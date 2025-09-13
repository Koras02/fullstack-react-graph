import { PostgreSqlDriver } from "@mikro-orm/postgresql";
import { __prod__ } from "./constants";
import { Post } from "./entities/Post";
import { MikroORM } from "@mikro-orm/core";
import path from "path";

console.log("dirname", __dirname);
export default {
  migrations: {
    path: path.join(__dirname, "../migrations"),
    pattern: /^[\w-]+\d+\.[tj]s$/,
  },
  entities: [Post],
  dbName: "lireddit",
  driver: PostgreSqlDriver,
  password: "wjdgh159753a",
  user: "postgres",
  host: "127.0.0.1",
  port: 5433,
  debug: !__prod__,
} as Parameters<typeof MikroORM.init>[0];
