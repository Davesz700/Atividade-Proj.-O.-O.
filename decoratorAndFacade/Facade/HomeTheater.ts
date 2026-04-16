import { Tv } from "./Tv"
import { AmbientLight } from "./AmbientLight"
import { MidiaPlayer } from "./MidiaPlayer"
import { Projector } from "./projector"
import { Receiver } from "./Receiver"
import { soundSys } from "./soundSys"


export class HomeTheater
{
    tv?: Tv | null
    soundSys?: soundSys | null
    projector?: Projector | null
    ambientLight?: AmbientLight | null
    receiver?: Receiver | null
    midiaPlayer?: MidiaPlayer | null

    constructor
    (

        tv: Tv,
        soundSys: soundSys,
        ambientLight: AmbientLight,
        projector: Projector,
        receiver: Receiver,
        midiaPlayer: MidiaPlayer
    )
    {
        this.tv = tv ?? null
        this.soundSys = soundSys ?? null
        this.projector   = projector ?? null
        this.ambientLight   = ambientLight ?? null
        this.receiver   = receiver ?? null
        this.midiaPlayer   = midiaPlayer ?? null
    }
    public playMoovie()
    {
        this.tv && this.tv.turnOn()
        this.tv && this.tv.configurate("Filme")

        this.soundSys && this.soundSys.turnOn()
        this.soundSys && this.soundSys.configurate("Filme")

        this.ambientLight && this.ambientLight.turnOn()
        this.ambientLight && this.ambientLight.configurate("Filme")

        this.midiaPlayer && this.midiaPlayer.turnOn()
        this.midiaPlayer && this.midiaPlayer.configurate("Filme")

        this.receiver && this.receiver?.turnOff()
        this.projector && this.projector?.turnOff()
    
    }
    public playMusic()
    {
        this.soundSys && this.soundSys.turnOn()
        this.soundSys && this.soundSys.configurate("Musica")

        this.midiaPlayer && this.midiaPlayer.turnOn()
        this.midiaPlayer && this.midiaPlayer.configurate("Musica")

        this.ambientLight && this.ambientLight.turnOn()
        this.ambientLight && this.ambientLight.configurate("Musica")

        this.tv && this.tv.turnOff()
        this.receiver && this.receiver.turnOff()
        this.projector && this.projector.turnOff()
    }
}