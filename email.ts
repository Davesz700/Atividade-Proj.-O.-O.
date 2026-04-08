import {Notification} from './notif.ts'
import {send} from './notif.ts'
import { GlobalInfo } from './singleton.ts'

class Email extends Notification implements send
{
    globalInfo: GlobalInfo = GlobalInfo.getInstance()
    send(message: string, destiny: string): void {
        let tries: number = 0
        try{
            console.log(`Enviando o seguinte email: ${message} para ${destiny}`)
            tries++;
        }
        catch{
            if(tries < this.globalInfo.getEmailResendTry()) this.send(message, destiny);
        }
    }
}