"use client"

import * as React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, IconBell, IconSettings } from "@NamelessLiberty/hephaestus"
import { AppNotificationsSettings, type AppSettingsTab } from "@NamelessLiberty/eleuthia-lib/react"

function AmadeusGeneralSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Amadeus Settings</CardTitle>
        <CardDescription>Configure preferences for Amadeus.</CardDescription>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        No Amadeus-specific settings configured yet.
      </CardContent>
    </Card>
  )
}

function AmadeusNotificationsSettings() {
  return <AppNotificationsSettings appId="amadeus" appName="Amadeus" />
}

export const settingsTabs: AppSettingsTab[] = [
  {
    id: "general",
    label: "General",
    icon: <IconSettings className="size-4" />,
    component: AmadeusGeneralSettings,
  },
  {
    id: "notifications",
    label: "Notifications",
    icon: <IconBell className="size-4" />,
    component: AmadeusNotificationsSettings,
  },
]

export default settingsTabs
