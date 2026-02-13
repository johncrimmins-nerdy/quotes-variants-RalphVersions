# Trust Pilot

Handles trust pilot related content for NME

## Trust Pilot Container (<TrustPilotContainer ... />)
This displays a full width trust pilot control.

```
Prop    | Type | Description
--------|------|--------
heading | StructuredText | Anything that needs to be displayed as a heading to the trust pilot container
variant | `summary` (default), `reviews`, `grid` | Displays the trustpilot widget in the format selected as the variant
theme   | `light` (default), `dark` | The trust pilot theme style
```

## Trust Pilot Block (<TrustPilotContentBlock ... />)
Trust Pilot Content Block which is inserted into structured text content blocks as part of the content

```
Prop    | Type | Description
--------|------|--------
theme   | `light` (default), `dark` | The trust pilot theme style