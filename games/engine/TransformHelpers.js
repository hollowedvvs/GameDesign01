//gets the final world position of parented transforms without changing the class Transform
class TransformHelpers {
    static getWorldPosition(transform) {
        let matrix = transform.getWorldMatrix()
        let point = new DOMPoint(0, 0).matrixTransform(matrix)
        return new Vector2(point.x, point.y)
    }
    //convert fixed UI offsets into proportional screen anchors
    static scaleUI(transform) {
        let width = 1200
        let height = 800

        transform.anchorMin.x += transform.offsetUpperLeft.x / width
        transform.anchorMin.y += transform.offsetUpperLeft.y / height

        transform.anchorMax.x += transform.offsetLowerRight.x / width
        transform.anchorMax.y += transform.offsetLowerRight.y / height

        transform.offsetUpperLeft = new Vector2(0, 0)
        transform.offsetLowerRight = new Vector2(0, 0)
    }
}

