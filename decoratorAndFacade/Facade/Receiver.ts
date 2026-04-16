export class Receiver
{
    constructor()
    {

    }
    public static createReceiver(): Receiver{
        return new Receiver
    }
    public configurate(perfil: string): void
    {
        console.log(`Configurando Receiver para ${perfil}`)
        return
    }
    public turnOn()
    {
        console.log(`Turning ${self.name} on`)
    }

    public turnOff()
    {
        console.log(`Turning ${self.name} off`)
    }
    
}