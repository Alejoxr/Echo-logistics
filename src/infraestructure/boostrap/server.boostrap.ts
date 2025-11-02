import express from 'express';
import http from 'http';
import envs from '../config/enviroment-vars';

export class ServerBoostrap{
    private app: express.Application;

    constructor(app: express.Application){
        this.app = app;
    }
    initialize():Promise<boolean>{
        return new Promise<boolean>((resolve,reject)=>{
            const server = http.createServer(this.app);
            const port = process.env.port || 4000;
            server.listen(port)
            .on('listening',()=>{
                console.log(`Server is running on port ${port}`);
                resolve(true);
            })
            .on("error",(err)=>{
                console.log(`Server isn´t running on port ${err}`);
                reject(false);

            });

        });
       
    }

}
