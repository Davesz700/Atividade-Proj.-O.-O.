import {Notification} from './notif.ts'
import {send} from './notif.ts'
import { GlobalInfo } from './singleton.ts'

export class Push extends Notification implements send
{
    globalInfo: GlobalInfo = GlobalInfo.getInstance()
    public static createPush(appName: string, destiny:string, message:string){
        return new Push(appName, destiny, message)
    }
    send(): void {
        let tries: number = 0
        try{
            console.log(`Enviando o seguinte push: ${this.message} para ${this.serverDestiny}`)
            tries++;
        }
        catch{
            if(tries < this.globalInfo.getPushResendTry()) this.send();
        }
    }
}