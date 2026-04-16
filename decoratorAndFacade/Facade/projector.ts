export class Projector
{
    constructor()
    {

    }
    public static createProjector(): Projector{
        return new Projector
    }
    public configurate(perfil: string): void
    {
        console.log(`Configurando Projector para ${perfil}`)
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