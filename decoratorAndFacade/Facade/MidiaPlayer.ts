export class MidiaPlayer
{
    constructor()
    {

    }
    public static createMidiaPlayer(): MidiaPlayer{
        return new MidiaPlayer
    }
    public configurate(perfil: string): void
    {
        console.log(`Configurando MidiaPlayer para ${perfil}`)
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