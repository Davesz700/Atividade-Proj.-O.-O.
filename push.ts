import {Notification} from './notif.ts'
import {send} from './notif.ts'
import { GlobalInfo } from './singleton.ts'

class Push extends Notification implements send
{
    globalInfo: GlobalInfo = GlobalInfo.getInstance()
    send(message: string, destiny: string): void {
        let tries: number = 0
        try{
            console.log(`Enviando o seguinte push: ${message} para ${destiny}`)
            tries++;
        }
        catch{
            if(tries < this.globalInfo.getPushResendTry()) this.send(message, destiny);
        }
    }
}