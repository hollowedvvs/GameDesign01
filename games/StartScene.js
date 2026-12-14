class StartController extends Component {
    message = "The hero has awoken..."
    elapsed = 0
    typingSpeed = 18
    introLabel = null

    update() {
        this.elapsed += Time.deltaTime

        //typerwriter effect
        let characters = Math.floor(this.elapsed * this.typingSpeed)
        this.introLabel.text = this.message.slice(0, characters)

        //1 second after finish
        let fadeStart = this.message.length / this.typingSpeed + 1

        //fade the prompt in
        let alpha = Math.max(0, Math.min(1, (this.elapsed - fadeStart) / 0.5))

        let prompt = this.gameObject.getComponent(TextLabel)
        prompt.fillStyle = `rgba(255, 255, 255, ${alpha})`

        if (alpha >= 1 && Input.keysDownThisFrame.includes("Enter")) {
            Globals.points = 0
            SceneManager.loadScene(TutorialLevel)
        }
    }
}

class StartScene extends Scene {
    constructor() {
        super("black")

        let intro = this.instantiate(
            new ScreenTextGameObject("", 50, -30)
        )

        let prompt = this.instantiate(
            new ScreenTextGameObject("Press ENTER to begin", 25, 60, "transparent")
        )

        prompt.addComponent(new StartController(), {
            introLabel: intro.getComponent(TextLabel)
        })
    }
}