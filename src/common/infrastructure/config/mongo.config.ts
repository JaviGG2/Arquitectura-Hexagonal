import mongoose from "mongoose";

interface MongoOptions {
    uri: string;
    dbName: string;
}

export class MongoConfig {

    private uri: string;
    private dbName: string;

    constructor(
        private readonly options: MongoOptions,
    ){
        const { dbName, uri } = options;
        this.uri = uri;
        this.dbName = dbName;
    }

    async connect(){
        try {
            await mongoose.connect(this.uri, { dbName: this.dbName });
            console.log("Mongo Conectado");
        } catch (error) {
            console.error("Error al conectar Mongo");
            throw error;
        }
    }
}