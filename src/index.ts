import * as Lark from '@larksuiteoapi/node-sdk';
import { ENV_VARS, TextMessageContent, ReceiveMessageEvent, MessageType } from './types/index.js';
import { query } from '@anthropic-ai/claude-agent-sdk';
import dotenv from 'dotenv';


dotenv.config();
const requiredEnvVars = Object.values(ENV_VARS);
const missingEnvVars = requiredEnvVars.filter(envVar => !process.env[String(envVar)]);

if (missingEnvVars.length > 0) {
  throw new Error(`Missing required environment variables: ${missingEnvVars.join(', ')}`);
}


const client: Lark.Client = new Lark.Client({
  appId: process.env[ENV_VARS.APP_ID]!,
  appSecret: process.env[ENV_VARS.APP_SECRET]!,
  domain: process.env[ENV_VARS.BASE_DOMAIN]!,
});

const wsClient: Lark.WSClient = new Lark.WSClient({
  appId: process.env[ENV_VARS.APP_ID]!,
  appSecret: process.env[ENV_VARS.APP_SECRET]!,
  domain: process.env[ENV_VARS.BASE_DOMAIN]!,
});


const eventDispatcher: Lark.EventDispatcher = new Lark.EventDispatcher({}).register({
  'im.message.receive_v1': async (data: ReceiveMessageEvent): Promise<void> => {
    const {
      message: { chat_id, content, msg_type, message_type },
    } = data;

    /**
     * 解析用户发送的消息。
     * Parse the message sent by the user.
     */

    try {
      const actualMsgType = msg_type || message_type;
      if (actualMsgType === MessageType.TEXT) {
        const parsedContent: TextMessageContent = JSON.parse(content);

        for await (const message of query({
          prompt: parsedContent.text,
          options: {
            maxTurns: 10,
            continue: true,
            permissionMode: "bypassPermissions",
            model: "opus",

          }
        })) {
          if (message.type === "result" && message.subtype === "success") {
            await client.im.v1.message.create({
              params: {
                receive_id_type: 'chat_id', // 消息接收者的 ID 类型，设置为会话ID。
              },
              data: {
                receive_id: chat_id, // 消息接收者的 ID 为消息发送的会话ID。
                content: JSON.stringify({ text: message.result }),
                msg_type: "text", // 设置消息类型为文本消息。 
              },
            });
          }
        }
      }
    } catch (error) {
      await client.im.v1.message.create({
        params: {
          receive_id_type: 'chat_id', // 消息接收者的 ID 类型，设置为会话ID。
        },
        data: {
          receive_id: chat_id, // 消息接收者的 ID 为消息发送的会话ID。
          content: JSON.stringify({ text: '解析消息失败，请发送文本消息' }),
          msg_type: "text", // 设置消息类型为文本消息。 
        },
      });

    }

  },
});

/**
 * 启动长连接，并注册事件处理器。
 * Start long connection and register event handler.
 */
wsClient.start({ eventDispatcher });