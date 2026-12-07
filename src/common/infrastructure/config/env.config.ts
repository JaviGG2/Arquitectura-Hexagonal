import "dotenv/config";
import Joi from "joi";


export interface EnvConfig {
    port: number,
    jwtSecret: string,
    saltRound: number,
    mongoUri: string,
    mongoDbName: string,
}



const envSchema = Joi.object({
    PORT: Joi.number().port().default(3000),
    JWT_SECRET: Joi.string().min(16).required(),
    SALT_ROUND: Joi.number().integer().min(4).max(15).default(10),
    MONGO_URI: Joi.string().uri({ scheme: ["mongodb", "mongodb+srv"] }).required(),
    MONGO_DB_NAME: Joi.string().trim().min(1).required(),
}).unknown(true)


const { error, value } = envSchema.validate(process.env, {
    abortEarly: false
})

if(error){
    const details = error.details.map((d)=>d.message).join(" | ")
    throw new Error(`Error en la configuracion de las variables de entornos => ${details}`);
}


export const envConfig: Readonly<EnvConfig> = Object.freeze({
    port: value.PORT as number,
    jwtSecret: value.JWT_SECRET as string,
    saltRound: value.SALT_ROUND as number,
    mongoUri: value.MONGO_URI as string,
    mongoDbName: value.MONGO_DB_NAME as string,
});