import Application from "../models/Application.js";
import ApiError from "../utils/ApiError.js";

const ALLOWED_FIELDS = [
  "company",
  "position",
  "location",
  "jobType",
  "workMode",
  "status",
  "priority",
  "salary",
  "jobUrl",
  "source",
  "appliedDate",
  "interviewDate",
  "followUpDate",
  "contactName",
  "contactEmail",
  "notes",
];

const pickAllowedFields = (data) => {
  return Object.fromEntries(
    ALLOWED_FIELDS
      .filter((field) =>
        Object.hasOwn(data, field)
      )
      .map((field) => [field, data[field]])
  );
};

const escapeRegex = (value) => {
  return value.replace(
    /[.*+?^${}()|[\]\\]/g,
    "\\$&"
  );
};

export const createApplication = async (
  userId,
  data
) => {
  const payload = pickAllowedFields(data);

  return Application.create({
    ...payload,
    user: userId,
  });
};

export const getApplications = async (
  userId,
  options
) => {
  const {
    search,
    status,
    priority,
    jobType,
    workMode,
    page = 1,
    limit = 10,
    sortBy = "createdAt",
    sortOrder = "desc",
  } = options;

  const filter = {
    user: userId,
  };

  if (status) filter.status = status;
  if (priority) filter.priority = priority;
  if (jobType) filter.jobType = jobType;
  if (workMode) filter.workMode = workMode;

  if (search) {
    const regex = new RegExp(
      escapeRegex(search),
      "i"
    );

    filter.$or = [
      { company: regex },
      { position: regex },
      { location: regex },
    ];
  }

  const direction =
    sortOrder === "asc" ? 1 : -1;

  const skip = (page - 1) * limit;

  const [applications, total] =
    await Promise.all([
      Application.find(filter)
        .sort({
          [sortBy]: direction,
          _id: direction,
        })
        .skip(skip)
        .limit(limit)
        .lean(),

      Application.countDocuments(filter),
    ]);

  return {
    applications,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      hasNextPage: page * limit < total,
      hasPrevPage: page > 1,
    },
  };
};

export const getApplicationById = async (
  userId,
  applicationId
) => {
  const application = await Application.findOne({
    _id: applicationId,
    user: userId,
  });

  if (!application) {
    throw new ApiError(
      404,
      "Application not found"
    );
  }

  return application;
};

export const updateApplication = async (
  userId,
  applicationId,
  data
) => {
  const payload = pickAllowedFields(data);

  if (Object.keys(payload).length === 0) {
    throw new ApiError(
      400,
      "No valid fields provided for update"
    );
  }

  const application =
    await Application.findOneAndUpdate(
      {
        _id: applicationId,
        user: userId,
      },
      {
        $set: payload,
      },
      {
        returnDocument: "after",
        runValidators: true,
      }
    );

  if (!application) {
    throw new ApiError(
      404,
      "Application not found"
    );
  }

  return application;
};

export const deleteApplication = async (
  userId,
  applicationId
) => {
  const application =
    await Application.findOneAndDelete({
      _id: applicationId,
      user: userId,
    });

  if (!application) {
    throw new ApiError(
      404,
      "Application not found"
    );
  }

  return application;
};