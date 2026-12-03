#!/bin/sh
set -eu

cd "$(dirname "$0")"
mkdir -p out
javac --add-modules jdk.httpserver --release 21 -d out src/study/arcade/*.java
exec java --add-modules jdk.httpserver -cp out study.arcade.StudyArcadeServer "${1:-8765}"
