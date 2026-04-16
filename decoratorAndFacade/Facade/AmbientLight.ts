export class AmbientLight
{
    constructor()
    {

    }
    public static createAmbientLight(): AmbientLight{
        return new AmbientLight
    }
    public configurate(perfil: string): void
    {
        console.log(`Configurando AmbientLight para ${perfil}`)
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