import mongoose, {
  Document,
  Model,
  Schema,
} from "mongoose";

/*
 * ============================================================
 * APPLICATION STATUS
 * ============================================================
 */

export const APPLICATION_STATUSES = [
  "SUBMITTED",
  "UNDER_REVIEW",
  "APPROVED",
  "REJECTED",
  "COMPLETED",
] as const;

export type ApplicationStatus =
  (typeof APPLICATION_STATUSES)[number];

/*
 * ============================================================
 * APPLICATION SOURCE
 *
 * ajmsbihar.org → AJMS2026
 * ajftrust.org  → AJFT2026
 * ============================================================
 */

export const APPLICATION_SOURCES = [
  "AJMS2026",
  "AJFT2026",
] as const;

export type ApplicationSource =
  (typeof APPLICATION_SOURCES)[number];

/*
 * ============================================================
 * DOCUMENT TYPE
 * ============================================================
 */

export interface IAssistanceApplication
  extends Document {
  applicationId: string;

  visitorId?: string;

  userId?: string;

  /*
   * Source
   */

  source: ApplicationSource;

  sourceWebsite?: string;

  /*
   * Personal details
   */

  fullName: string;

  dateOfBirth?: string;

  gender?: string;

  fatherName?: string;

  motherName?: string;

  maritalStatus?: string;

  /*
   * Contact
   */

  phone: string;

  alternatePhone?: string;

  email?: string;

  /*
   * Address
   */

  address?: string;

  village?: string;

  postOffice?: string;

  policeStation?: string;

  block?: string;

  district: string;

  state: string;

  pincode?: string;

  /*
   * Disability
   */

  disabilityType?: string;

  disabilityPercentage?: string;

  disabilityCertificateNumber?: string;

  disabilityCertificateDate?: string;

  /*
   * Assistance
   */

  assistanceType: string;

  assistanceSubType?: string;

  description?: string;

  /*
   * Documents
   */

  documents?: string[];

  /*
   * Bank details
   */

  bankName?: string;

  accountHolderName?: string;

  accountNumber?: string;

  ifscCode?: string;

  /*
   * Status
   */

  status: ApplicationStatus;

  /*
   * Admin
   */

  adminNote?: string;

  reviewedBy?: string;

  reviewedAt?: Date;

  approvedAt?: Date;

  rejectedAt?: Date;

  completedAt?: Date;

  /*
   * Timestamps
   */

  createdAt: Date;

  updatedAt: Date;
}

/*
 * ============================================================
 * SCHEMA
 * ============================================================
 */

const AssistanceApplicationSchema =
  new Schema<IAssistanceApplication>(
    {
      /*
       * --------------------------------------------------------
       * APPLICATION ID
       * --------------------------------------------------------
       */

      applicationId: {
        type: String,

        required: true,

        unique: true,

        index: true,

        trim: true,
      },

      /*
       * --------------------------------------------------------
       * VISITOR ID
       * --------------------------------------------------------
       */

      visitorId: {
        type: String,

        trim: true,

        index: true,
      },

      /*
       * --------------------------------------------------------
       * USER ID
       * --------------------------------------------------------
       */

      userId: {
        type: String,

        trim: true,

        index: true,
      },

      /*
       * --------------------------------------------------------
       * SOURCE
       * --------------------------------------------------------
       */

      source: {
        type: String,

        enum: APPLICATION_SOURCES,

        required: true,

        default: "AJMS2026",

        index: true,

        trim: true,
      },

      sourceWebsite: {
        type: String,

        trim: true,

      },

      /*
       * --------------------------------------------------------
       * PERSONAL DETAILS
       * --------------------------------------------------------
       */

      fullName: {
        type: String,

        required: true,

        trim: true,
      },

      dateOfBirth: {
        type: String,

        trim: true,
      },

      gender: {
        type: String,

        trim: true,
      },

      fatherName: {
        type: String,

        trim: true,
      },

      motherName: {
        type: String,

        trim: true,
      },

      maritalStatus: {
        type: String,

        trim: true,
      },

      /*
       * --------------------------------------------------------
       * CONTACT
       * --------------------------------------------------------
       */

      phone: {
        type: String,

        required: true,

        trim: true,

        index: true,
      },

      alternatePhone: {
        type: String,

        trim: true,
      },

      email: {
        type: String,

        trim: true,

        lowercase: true,
      },

      /*
       * --------------------------------------------------------
       * ADDRESS
       * --------------------------------------------------------
       */

      address: {
        type: String,

        trim: true,
      },

      village: {
        type: String,

        trim: true,

        index: true,
      },

      postOffice: {
        type: String,

        trim: true,
      },

      policeStation: {
        type: String,

        trim: true,
      },

      block: {
        type: String,

        trim: true,
      },

      district: {
        type: String,

        required: true,

        trim: true,

        index: true,
      },

      state: {
        type: String,

        required: true,

        default: "Bihar",

        trim: true,
      },

      pincode: {
        type: String,

        trim: true,
      },

      /*
       * --------------------------------------------------------
       * DISABILITY DETAILS
       * --------------------------------------------------------
       */

      disabilityType: {
        type: String,

        trim: true,

        index: true,
      },

      disabilityPercentage: {
        type: String,

        trim: true,
      },

      disabilityCertificateNumber: {
        type: String,

        trim: true,
      },

      disabilityCertificateDate: {
        type: String,

        trim: true,
      },

      /*
       * --------------------------------------------------------
       * ASSISTANCE
       * --------------------------------------------------------
       */

      assistanceType: {
        type: String,

        required: true,

        trim: true,

        index: true,
      },

      assistanceSubType: {
        type: String,

        trim: true,
      },

      description: {
        type: String,

        trim: true,
      },

      /*
       * --------------------------------------------------------
       * DOCUMENTS
       * --------------------------------------------------------
       */

      documents: {
        type: [String],

        default: [],
      },

      /*
       * --------------------------------------------------------
       * BANK DETAILS
       * --------------------------------------------------------
       */

      bankName: {
        type: String,

        trim: true,
      },

      accountHolderName: {
        type: String,

        trim: true,
      },

      accountNumber: {
        type: String,

        trim: true,
      },

      ifscCode: {
        type: String,

        trim: true,

        uppercase: true,
      },

      /*
       * --------------------------------------------------------
       * STATUS
       * --------------------------------------------------------
       */

      status: {
        type: String,

        enum: APPLICATION_STATUSES,

        required: true,

        default: "SUBMITTED",

        index: true,
      },

      /*
       * --------------------------------------------------------
       * ADMIN
       * --------------------------------------------------------
       */

      adminNote: {
        type: String,

        trim: true,

        default: "",
      },

      reviewedBy: {
        type: String,

        trim: true,
      },

      reviewedAt: {
        type: Date,
      },

      approvedAt: {
        type: Date,
      },

      rejectedAt: {
        type: Date,
      },

      completedAt: {
        type: Date,
      },
    },

    {
      timestamps: true,

      versionKey: false,

      collection:
        "assistance_applications",
    }
  );

/*
 * ============================================================
 * INDEXES
 * ============================================================
 */

AssistanceApplicationSchema.index({
  source: 1,

  createdAt: -1,
});

AssistanceApplicationSchema.index({
  status: 1,

  createdAt: -1,
});

AssistanceApplicationSchema.index({
  district: 1,

  status: 1,
});

AssistanceApplicationSchema.index({
  phone: 1,

  createdAt: -1,
});

AssistanceApplicationSchema.index({
  visitorId: 1,
});

AssistanceApplicationSchema.index({
  disabilityType: 1,

  status: 1,
});

/*
 * ============================================================
 * MODEL
 *
 * Important:
 * Reuse existing model during Next.js hot reload.
 * ============================================================
 */

const AssistanceApplication =
  (mongoose.models
    .AssistanceApplication as Model<IAssistanceApplication>) ||
  mongoose.model<IAssistanceApplication>(
    "AssistanceApplication",
    AssistanceApplicationSchema
  );

export default AssistanceApplication;