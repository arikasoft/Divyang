import mongoose, {
  Document,
  Model,
  Schema,
} from "mongoose";

export type PortalSource =
  | "AJMS2026"
  | "AJFT2026";

export interface IPortalVisitor
  extends Document {
  visitorId: string;
  sourceCode: PortalSource;
  sourceWebsite: string;
  applicationId?: string;
  status:
    | "STARTED"
    | "APPLICATION_STARTED"
    | "SUBMITTED";
  createdAt: Date;
  updatedAt: Date;
}

const PortalVisitorSchema =
  new Schema<IPortalVisitor>(
    {
      visitorId: {
        type: String,
        required: true,
        unique: true,
        index: true,
      },

      sourceCode: {
        type: String,
        required: true,
        enum: [
          "AJMS2026",
          "AJFT2026",
        ],
        index: true,
      },

      sourceWebsite: {
        type: String,
        required: true,
        trim: true,
      },

      applicationId: {
        type: String,
        trim: true,
        index: true,
      },

      status: {
        type: String,
        enum: [
          "STARTED",
          "APPLICATION_STARTED",
          "SUBMITTED",
        ],
        default: "STARTED",
        index: true,
      },
    },
    {
      timestamps: true,
      versionKey: false,
      collection: "portal_visitors",
    }
  );

const PortalVisitor: Model<IPortalVisitor> =
  mongoose.models.PortalVisitor ||
  mongoose.model<IPortalVisitor>(
    "PortalVisitor",
    PortalVisitorSchema
  );

export default PortalVisitor;