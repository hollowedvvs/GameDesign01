class DeathController extends Component {
    restartTime = 0

    start() {
        this.restartTime = Time.time + 2
    }

    update() {
        if (Time.time >= this.restartTime) {
            SceneManager.loadScene(DeathScene.restartLevel)
        }
    }
}

class DeathScene extends Scene {
    static restartLevel = null

    constructor() {
        super("black")

        this.instantiate(
            new ScreenTextGameObject("YOU DIED", 70, -40, "red")
        )

        let prompt = this.instantiate(
            new ScreenTextGameObject("Try again...", 30, 40)
        )

        prompt.addComponent(new DeathController())
    }
}