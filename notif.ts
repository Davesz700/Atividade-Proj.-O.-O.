export interface send{
    send(message: string, destiny: string): void
}




export class Notification{
    appname: string
    serverDestiny: string
    message: string
    
    constructor
    (
        appname: string,
        serverDestiny: string,

        message: string
    ){
        this.appname = appname
        this.serverDestiny = serverDestiny
        this.message = message
    }
    notificationCreate(appname: string, serverDestiny: string, message: string): Notification{
        return new Notification(appname, serverDestiny, message)
    }

}