class ExitDoorController extends Component {
    nextLevel = null

    onTriggerStay(other) {
        if (other.tags.includes("Player") && this.nextLevel) {
            SceneManager.loadScene(this.nextLevel)
            this.nextLevel = null
        }
    }
}

class ExitDoorGameObject extends GameObject {
    constructor(nextLevel) {
        super("ExitDoor", [], "default")

        this.addComponent(new Polygon(), {
            fillStyle: "brown",
            points: [
                new Vector2(-30, -120),
                new Vector2(30, -120),
                new Vector2(30, 0),
                new Vector2(-30, 0)
            ]
        })
        //trigger scene
        this.addComponent(new Collider(), {
            isTrigger: true
        })

        this.addComponent(new ExitDoorController(), {
            nextLevel: nextLevel
        })
    }
}