class Polygon extends Component {
    //polygon fill color
    fillStyle = "magenta"

    //points making up the polygon
    points = []

    alpha = 1

    draw(ctx) {
        //engine already handles canvas size and clearing
        ctx.save()

        ctx.globalAlpha = this.alpha

        //moves through each corner of the polygon
        ctx.beginPath()

        for (const point of this.points) {
            ctx.lineTo(point.x, point.y)
        }

        ctx.fillStyle = this.fillStyle
        ctx.fill()
        ctx.restore()
    }
}
