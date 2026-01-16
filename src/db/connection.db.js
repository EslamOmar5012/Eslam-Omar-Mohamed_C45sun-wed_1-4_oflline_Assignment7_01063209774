import { Sequelize } from "sequelize";
import {
  DB_NAME,
  DB_USERNAME,
  DB_HOST,
  DB_PASSWORD,
  DB_PORT,
} from "../../config/index.js";

export const sequelize = new Sequelize(DB_NAME, DB_USERNAME, DB_PASSWORD, {
  host: DB_HOST,
  dialect: "mysql",
  port: DB_PORT,
});

export const checkDBConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection has been estableshed successfully");
  } catch (error) {
    console.error("error in DB connection : ", error.message);
  }
};

export const SyncDBConnection = async () => {
  try {
    await sequelize.sync({ force: false, alter: false });
  } catch (error) {}
};
