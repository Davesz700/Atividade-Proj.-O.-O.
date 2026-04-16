export class soundSys
{
    constructor()
    {

    }
    public static createsoundSys(): soundSys{
        return new soundSys
    }
    public configurate(perfil: string): void
    {
        console.log(`Configurando soundSys para ${perfil}`)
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