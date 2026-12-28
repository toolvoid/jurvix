---
title: "AirDrop Security Flaw: Update Your iPhone and Mac"
date: 2026-12-25T12:41:41+05:30
summary: "Researchers showed AirDrop could be abused without a tap. Apple patched a related security flaw; here's how to update and reduce your exposure."
category: tools
image: /images/apple-airdrop-security-update-cover-v2.webp
imageAlt: "Generic devices exchange nearby signals behind a protective shield."
source: https://support.apple.com/en-us/150281
sourceName: "Apple iOS and iPadOS security advisory"
draft: false
---

If you use [AirDrop](https://support.apple.com/en-us/119857) to move files between your Apple devices, check your software version. Apple released a security update on December 21, and on December 24 researchers at Calif reported that a fixed flaw could also be used in an AirDrop attack requiring no tap from the phone owner.

The researchers demonstrated the issue on test devices. That is different from proving ordinary iPhone users are being attacked. The most useful step is to keep all your devices updated.

*Disclosure: AI tools helped prepare this defensive consumer explainer. The artwork is an original concept illustration.*

## What did the AirDrop security research find?

AirDrop lets nearby Apple devices exchange photos, videos and documents. Many people leave it on a setting that limits who can send them files.

Calif's December 24 research described a lab demonstration on iOS 27.3 even with AirDrop limited to contacts. The researchers combined more than one flaw to demonstrate a serious risk.

> **Zero-click attack:** A security attack that does not require you to tap a link, accept a file, or interact with the device.

Apple's December 21 [security advisory](https://support.apple.com/en-us/150281) identifies a related flaw as CVE-2026-114015. A CVE is a public identification number for a known software vulnerability. Apple says it fixed a problem with the checks used to establish trusted encrypted connections.

Apple credits researchers from Substrate, OpenAI Codex Security, Anthropic Research and others in its notice. This makes the story relevant to the growing use of AI in security research.

## Has Apple fixed the issue?

<figure class="section-figure">
  <img src="/images/apple-airdrop-security-update-explainer-v2.svg" alt="Two defensive panels distinguish updating the receiving device to address the known flaw from an incident review requiring trusted support if prior compromise is suspected." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>This is general defensive guidance derived from the article; it contains no exploit details or guarantee of device integrity. - Jurvix illustration.</figcaption>
</figure>

Apple's iOS and iPadOS 27.3.1 update addresses that underlying certificate-validation flaw; a [macOS Golden Gate 27.3.1 advisory](https://support.apple.com/en-us/150285) also lists it.

Do not interpret one fix as a promise that every related security risk is gone. Calif separately reported that devices that were already compromised could still pose risks to other devices tied to the same account. Updating is essential, but it is not a complete incident-response plan if you think a device has already been compromised.

Apple also described a distinct vulnerability, CVE-2026-145459, that may have been used in sophisticated attacks against specific people. That warning should not be confused with a confirmed real-world AirDrop attack.

The researchers tested Contacts Only in their demonstration. That detail matters for households where everyone already uses the more restrictive setting. Check the software version on the receiving device as well as the phone you normally send from. The demonstration establishes a problem on affected software. It can’t tell you whether anyone accessed a particular phone.

## How to check the receiving device

![Three defensive actions: update every device, turn AirDrop receiving off if necessary, and seek trusted help for suspected compromise](/images/apple-airdrop-security-update-checklist.svg)

*Illustration: Original Jurvix security checklist, not a real device screen.*

1. Back up your iPhone or iPad, connect it to power and Wi-Fi, and open **Settings > General > Software Update**. Install the latest available update.
2. On a Mac, check **System Settings > General > Software Update**.
3. Update your other Apple devices, not just your main phone. Older models may show different available versions.
4. If a device cannot be updated, Calif recommends setting AirDrop to **Receiving Off**. Keeping it off when you do not need it is a reasonable precaution.
5. If you have a reason to suspect actual compromise, seek help from Apple or a trusted IT security professional. An update fixes known flaws but does not prove a previously affected device is clean.

See Apple's [official iPhone update instructions](https://support.apple.com/en-in/118575) for the full process.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Apple: Security content of iOS and iPadOS 27.3.1](https://support.apple.com/en-us/150281)
- [Apple: Security content of macOS Golden Gate 27.3.1](https://support.apple.com/en-us/150285)
- [Calif: December 24 research report and protective advice](https://calif.io/research/airdrop)
- [Apple India: Update your iPhone or iPad](https://support.apple.com/en-in/118575)
- [Apple India: Update your Apple software](https://support.apple.com/en-in/guide/personal-safety/ips4930e3486/1.0/web/1.0)
