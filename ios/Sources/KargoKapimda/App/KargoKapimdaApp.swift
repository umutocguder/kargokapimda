/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11 Hopem Software Proprietary License.
 */

import SwiftUI

public struct KargoKapimdaRootView: View {
    @StateObject private var sessionManager = DoorstepSessionManager()

    public init() {}

    public var body: some View {
        CatalogView()
            .environmentObject(sessionManager)
    }
}
