
export class GlobalInfo{
    private static Instance: GlobalInfo | null = null
    appName: string
    smsRt: number
    emailRt: number
    pushRt:number   
    private constructor(

    )
    {
        this.appName = "appName"
        this.smsRt = 3
        this.emailRt = 2
        this.pushRt = 5
    }
    public static getInstance(): GlobalInfo{
        if(GlobalInfo.Instance == null){
            return new GlobalInfo()
        }
        else{
            return GlobalInfo.Instance
        }
    }
    public getSmsResendTry(): number{
        return this.smsRt
    }
    public getEmailResendTry(): number{
        return this.emailRt
    }
    public getPushResendTry(): number{
        return this.pushRt
    }
}