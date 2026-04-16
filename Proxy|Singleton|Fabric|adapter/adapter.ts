import { send } from "./notif";
import { zapzap } from "./whatsappAPI";
class whatsappAdapter implements send
{
    private whatsappApi: zapzap
    constructor()
    {
        this.whatsappApi = zapzap.createApiInstance();
    }
    public send()
    {
        this.whatsappApi.enviarVAICORINTHIANS();
    }
}