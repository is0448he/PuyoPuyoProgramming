class Stage{
    static dtageElement = null;

    static initialize() {
        Stage.stageElement = document.getElementById("stage");
        Stage.stageElement.style.width = Config.puyoImageWidth * Config.stageClos + "px";
        Stage.stageElement.style.height = Config.puyoImageHeight * Config.stageRows + "px";
        Stage.stageElement.style.backgroundColor = Config.stageBackgroundColor;
    }
}