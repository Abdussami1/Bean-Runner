import kaplay from "kaplay";

const k = kaplay({
    background: [135, 206, 235],
});

k.loadBean();
k.setGravity(1800);

const JUMP_FORCE = 650;
const BASE_SPEED = 400;

// ================= START SCENE =================
k.scene("start", () => {
    k.add([
        k.text("BEAN RUNNER\n\nPress SPACE or CLICK to Start", {
            size: 40,
            align: "center",
        }),
        k.pos(k.center()),
        k.anchor("center"),
    ]);

    k.onKeyPress("space", () => k.go("game"));
    k.onClick(() => k.go("game"));
});

// ================= GAME SCENE =================
k.scene("game", () => {

    let score = 0;
    let gameSpeed = BASE_SPEED;

    // ---------- PLAYER ----------
    const player = k.add([
        k.sprite("bean"),
        k.pos(120, k.height() - 96),
        k.area(),
        k.body(),
        k.anchor("center"),
    ]);

    // ---------- GROUND ----------
    k.add([
        k.rect(k.width(), 48),
        k.pos(0, k.height() - 48),
        k.area(),
        k.body({ isStatic: true }),
        k.color(60, 60, 60),
    ]);

    // ---------- UI ----------
    const scoreUI = k.add([
        k.text("Score: 0", { size: 28 }),
        k.pos(24, 24),
        k.fixed(),
    ]);

    // ---------- CONTROLS ----------
    const jump = () => {
        if (player.isGrounded()) {
            player.jump(JUMP_FORCE);
        }
    };

    k.onKeyPress("space", jump);
    k.onKeyPress("up", jump);
    k.onClick(jump);

    // Fast fall
    k.onKeyDown("down", () => {
        if (!player.isGrounded()) {
            player.weight = 3000;
        }
    });

    k.onKeyRelease("down", () => {
        player.weight = 1800;
    });

    // ---------- OBSTACLES ----------
    k.loop(1.2, () => {

        gameSpeed += 15;

        const obstacle = k.add([
            k.rect(40, 60),
            k.pos(k.width(), k.height() - 78),
            k.area(),
            k.body({ isStatic: true }),
            k.move(LEFT, gameSpeed),
            k.color(200, 50, 50),
            k.offscreen(),     // ✅ REQUIRED
            "obstacle",
        ]);

        obstacle.onExitScreen(() => obstacle.destroy());
    });

    // ---------- COLLISION ----------
    player.onCollide("obstacle", () => {
        k.go("gameover", score);
    });

    // ---------- SCORE ----------
    k.loop(0.25, () => {
        score++;
        scoreUI.text = `Score: ${score}`;
    });
});

// ================= GAME OVER =================
k.scene("gameover", (score) => {
    k.add([
        k.text(`Game Over\nScore: ${score}\n\nPress SPACE to Restart`, {
            size: 36,
            align: "center",
        }),
        k.pos(k.center()),
        k.anchor("center"),
    ]);

    k.onKeyPress("space", () => k.go("game"));
    k.onClick(() => k.go("game"));
});

// ================= START GAME =================
k.go("start");
