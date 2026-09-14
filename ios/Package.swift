// swift-tools-version: 6.0
/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11 Hopem Software Proprietary License.
 */

import PackageDescription

let package = Package(
    name: "KargoKapimda",
    platforms: [
        .iOS(.v17),
        .macOS(.v14)
    ],
    products: [
        .library(
            name: "KargoKapimda",
            targets: ["KargoKapimda"]
        )
    ],
    targets: [
        .target(
            name: "KargoKapimda",
            path: "Sources/KargoKapimda"
        ),
        .testTarget(
            name: "KargoKapimdaTests",
            dependencies: ["KargoKapimda"],
            path: "Tests/KargoKapimdaTests"
        )
    ]
)
