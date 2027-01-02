# Approvals and notifications

What an AI assistant may change only after asking waits until you say yes yourself. The assistant cannot answer for you: it gets no code and only learns that CustosHome waits for you.

![A question: who asks, what would change and why](shot:approvals)

## How it goes

1. The assistant wants to change something. CustosHome holds the call and sends you a notification.
2. You tap it and see who asks, from which chat, what for, and which rights it needs. The letters are the ones from [Rights](rights.md): C create, R read, U change, D delete, X run. **Details** shows what exactly the assistant sends.
3. **Allow** makes the change, **Deny** drops it.

**Approvals** stands in [My area](my-area.md): the list in the middle, the chosen request beside it. On a phone you see the list first, then one request after the other; it says "Request 1 of 3", and the arrows lead to the others. You have 10 minutes. If the assistant no longer waits by then, tell it that it can go on; your yes counts for 5 minutes and only for exactly this call.

The chat, the reason and the purpose of a plan are the assistant's own words. CustosHome cannot check them.

## The coloured hint

Each request says what happened in the same chat within the last 24 hours. Tap it for the numbers and the latest requests.

- **Red:** you denied something in this chat.
- **Yellow:** the first request in 24 hours, no chat named, or you denied the same action in another chat.
- **Green:** a known chat, with at least three yeses and no no. Requests that delete never get green.

It is only a hint. CustosHome goes by the chat name the assistant gives, and another chat could give the same one.

## The list

The list always starts with the filter **Open**: you see only what waits for you. That stays first, whatever filter you choose. With **All**, below it comes what runs without asking for now, and then, by day, what is done. The other filters:

- **Running:** plans and releases that still hold.
- **Allowed** and **Denied:** your answers.
- **Failed:** you allowed it, but it did not work, or part of it did not.
- **Ran out:** nobody answered in time.

You can also filter by chat, or search for a word.

## What happened to a request

Open a request that is done to see when and on which device you answered, and what the assistant did with it. If a notification leads to a request that is gone, for example because you answered it on the computer, it opens the same way. What a plan allowed but did not name among its steps is marked. Requests stay for three days.

## After a no: stop more

When you deny a request, it is denied at once. Then the page asks whether that is enough:

- **Only this request:** the assistant may go on asking.
- **Lock the access:** this assistant stops with all your chats. Its plans, releases and waiting requests end. It stays connected: **Unlock** at the top of the list lets it go on.
- **Switch on maintenance mode** (admins only): no AI assistant and no API key gets through, and everyone else is signed out. It stays on until you choose **End maintenance**, also after a restart. The systems of your home go on as usual.

What has already run stays as it is, and a call that is already running still finishes.

## Larger work

When the assistant repeats the same change many times, for example deleting many entries, open **Stop asking every time …** on the request and tap **Allow all of this kind for 15 min**. Then only this one action with the same tool on the same system runs without asking, and only for this assistant. If you tap it on a request that deletes, it also deletes without asking for that long. Everything else still asks.

There, under **Allow more in …**, the assistant may change a whole system for 15 or 60 minutes without a question each time. With such a release you are still asked before every deletion, also by tools whose package does not say what they do.

What runs without asking stands in the list under **Without asking for now**. Open it to see which changes ran through. You can end it at any time. While a plan waits or runs, CustosHome offers no new ones. Earlier ones go on, but never for what departs from a plan.

## Plans: many steps, one yes

For several changes the assistant should first hand in a plan. CustosHome tells it so when it connects, and again when it sends single changes shortly after each other. If it still does not, ask it: "Hand in a plan first." A single change stays a single request.

1. You see which actions the assistant needs and what it may do there, for example change and delete areas. Unfold the planned steps if you want to.
2. **Allow** permits these actions: in any order, as often as needed and for any entry, also when they delete. Reading in the same systems is part of it, unless you set it to ask and the plan does not name it.
3. If the assistant wants another action, such as lights instead of areas, or a further right, CustosHome asks you: **Not in the plan you allowed**. The new right stands beside what the plan allows already. If you deny it, the whole plan ends.

Where a step says **Still open**, the assistant does not know those details yet, for example the answers to a form that only appears later. It fills them in later without asking you again. Which action it is stays fixed all the same.

A departure can be harmless. It can also mean that a text the assistant read, for example a letter or a log, slipped it instructions. Allow it only if you can explain it.

Each chat has its own plan, and several can run at the same time. They stand under **Approvals**, where **End now** ends them. A plan ends by itself 15 minutes after its last call.

> Read a plan before you allow it, above all what it deletes. CustosHome cannot tell whether the assistant picks the right entry within an allowed action. If the assistant had already read a foreign text, an attack may be in the plan itself.

<a id="iphone"></a>

## Notifications on an iPhone or iPad

You need iOS 16.4 or newer. Apple allows notifications only for pages on the Home Screen.

1. Open CustosHome in Safari and sign in.
2. Choose **Share** and then **Add to Home Screen**.
3. Open CustosHome from the new icon and sign in there again if you are asked to.
4. Tap your name at the top right, open **My account → Notifications** and tap **Switch on** at **This device**. Allow the notifications.
5. **Send a test** shows whether they arrive.

## Notifications on other devices

Open **My account → Notifications** in the browser and tap **Switch on** at **This device**. Each device is switched on by itself.

## Answering away from home

If your reverse proxy keeps the web interface closed from outside, the notification still arrives away from home, but you can answer only through your VPN.

> Notifications go encrypted through the push service of the browser maker, for example Apple or Google. It cannot read the text. CustosHome needs a way out to the internet for them.
