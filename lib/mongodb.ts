import mongoose from "mongoose";

type MongooseCache = {
  conn: typeof mongoose | null;
  promise:
    | Promise<typeof mongoose>
    | null;
};

declare global {
  var mongooseCache:
    | MongooseCache
    | undefined;
}

const cached =
  global.mongooseCache ?? {
    conn: null,
    promise: null,
  };

if (!global.mongooseCache) {
  global.mongooseCache = cached;
}

function getMongoURI(): string {
  const uri =
    process.env.MONGODB_URI;

  if (
    !uri ||
    typeof uri !== "string" ||
    !uri.trim()
  ) {
    throw new Error(
      "MONGODB_URI is missing."
    );
  }

  return uri.trim();
}

async function connectDB() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise =
      mongoose.connect(
        getMongoURI(),
        {
          bufferCommands: false,
        }
      );
  }

  try {
    cached.conn =
      await cached.promise;

    console.log(
      "Divyang MongoDB connected:",
      cached.conn.connection.name
    );

    return cached.conn;
  } catch (error) {
    cached.promise = null;
    cached.conn = null;
    throw error;
  }
}

export default connectDB;