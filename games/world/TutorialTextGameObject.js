class TutorialTextGameObject extends GameObject {
    constructor(text) {
        super("TutorialText", [], "default")

        this.addComponent(new TextLabel(), {
            text: text,
            font: "16px PressStart",
            textAlign: "center"
        })
    }
}