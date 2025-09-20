import { StreamChat } from "stream-chat";

let streamClient;

const getStreamClient = () => {
  if (!streamClient) {
    const apiKey = process.env.STREAM_API_KEY;
    const apiSecret = process.env.STREAM_API_SECRET;

    if (!apiKey || !apiSecret) {
      throw new Error(
        "❌ Stream API key or Secret is missing in environment variables"
      );
    }

    streamClient = StreamChat.getInstance(apiKey, apiSecret);
  }
  return streamClient;
};

export const upsertStreamUser = async (userData) => {
  try {
    const client = getStreamClient();
    await client.upsertUsers([userData]);
    return userData;
  } catch (error) {
    console.error("❌ Error upserting Stream user:", error.message);
    throw error;
  }
};

export const generateStreamToken = (userId) => {
  try {
    if (!userId) throw new Error("User ID is required to generate a token");

    const client = getStreamClient();
    return client.createToken(userId.toString());
  } catch (error) {
    console.error("❌ Error generating Stream token:", error.message);
    throw error;
  }
};
