import { mongoConfig, server } from "./container";
import { FactoryRoute } from "./factory-route";
import { AppServer } from "./server";

(()=>{
    bootstrap();
})()


async function bootstrap() {
    //* Start mongoConfig
    await mongoConfig.connect();

    //* Start server
    server.start();

}