# Approvals and notifications

What an AI assistant may change only after asking waits until you say yes yourself. The assistant cannot answer for you: it gets no code and only learns that CustosHome waits for you.

## How it goes

1. The assistant wants to change something. CustosHome holds the call and sends you a notification.
2. You tap it and see what would happen and what exactly the assistant sends.
3. **Allow** makes the change, **Deny** drops it.

The same list is in the Workbench under **Approvals**. You have 10 minutes. If the assistant no longer waits by then, tell it that it can go on; your yes counts for 5 minutes and only for exactly this call.

## Larger work

When the assistant repeats the same change many times, for example deleting many entries, tap **Allow all of this kind for 15 min** on the request. Then only this one action with the same tool on the same system runs without asking, and only for this assistant. If you tap it on a request that deletes, it also deletes without asking for that long. Everything else still asks.

Under **Allow more in …** the assistant may change a whole system for 15 or 60 minutes without a question each time. With such a release you are still asked before every deletion, also by tools whose package does not say what they do.

What runs without asking stands under **Without asking for now**. There you see how many changes ran through; tap it to see which ones. You can end it at any time. While a plan waits or runs, these releases do not hold.

## Plans: many steps, one yes

For several changes the assistant should first hand in a plan with every step. CustosHome tells it so when it connects, and again when it sends single changes shortly after each other. If it still does not, ask it: "Hand in a plan first." A single change stays a single request.

1. You see an overview and below it every step in order.
2. **Allow** releases all steps at once, also those that delete something. Then exactly these steps run.
3. If the assistant departs from it, CustosHome holds the call and asks you: **Not in the plan**. If you deny it, the whole plan ends.

Where a step says **Still open**, the assistant does not know those details yet, for example the answers to a form that only appears later. It fills them in later without asking you again. What the step does is fixed all the same, and steps that can delete leave nothing open.

A departure can be harmless. It can also mean that a text the assistant read, for example a letter or a log, slipped it instructions. Allow it only if you can explain it.

A running plan stands under **Approvals**, where **End now** ends it. It ends by itself 15 minutes after the last step. While it runs, CustosHome also asks for calls from another chat over the same connection.

> Read a plan before you allow it, above all what it deletes. If the assistant had already read a foreign text, an attack may be in the plan itself.

## Notifications on an iPhone or iPad {#iphone}

You need iOS 16.4 or newer. Apple allows notifications only for pages on the Home Screen.

1. Open CustosHome in Safari and sign in.
2. Choose **Share** and then **Add to Home Screen**.
3. Open CustosHome from the new icon and sign in there again if you are asked to.
4. Open **Workbench → Approvals** and tap **Switch on** at **This device**. Allow the notifications.
5. **Send a test** shows whether they arrive.

## Notifications on other devices

Open **Approvals** in the browser and tap **Switch on** at **This device**. Each device is switched on by itself.

## Answering away from home

If the web interface opens from the local network only (set under **Users**), the notification still arrives away from home, but you can answer only through your VPN.

> Notifications go encrypted through the push service of the browser maker, for example Apple or Google. It cannot read the text. CustosHome needs a way out to the internet for them.
