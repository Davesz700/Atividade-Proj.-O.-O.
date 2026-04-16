export class Tv
{
    constructor()
    {

    }
    public static createTv(): Tv{
        return new Tv
    }
    public configurate(perfil: string): void
    {
        console.log(`Configurando Tv para ${perfil}`)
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