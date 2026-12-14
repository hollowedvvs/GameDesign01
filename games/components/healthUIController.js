//copied from points to display health numerical value.
class healthUIController extends Component {
    start() {
        //sets starting score text
        this.updateText()
    }


    update(delta) {
        //updates score display when points change
        this.updateText()
    }

    updateText() {
        let textLabel = this.gameObject.getComponent(TextLabel)
        let player = GameObject.find("Player")
        let health = player?.getComponent(Health)

        if (!textLabel) {
            return
        }

        textLabel.text = "Health: " + (health?.health ?? 0)
    }

}
