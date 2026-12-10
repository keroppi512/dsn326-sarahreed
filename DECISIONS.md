# Decisions

*Every decision you make this term, with a date and a reason. Your AI log lives here too.*

Replace this placeholder in Week 1. Put something real in it — your backlog item and why you picked it is a decision like any other.

**What goes in:** decisions, the gaps you closed and how, what you declined to do, what you cut, system decisions, anything you re-framed later, and your AI log. **What doesn't:** raw findings. Those go in [EVIDENCE.md](EVIDENCE.md).

Write it as you go. Reconstructing this in Week 7 produces a file that reads like a case study rather than a record, and the design walkthrough will find the difference.

Full structure is in the **Decision Record** template. The short version:

```markdown
## 2026-09-14 — Chose Option B over A

**What I decided:** [one line]
**Why:** [the evidence, named]
**What I gave up:** [the cost]
**What would change this:** [what evidence would flip it]
```

For an AI entry, same shape: which tool, what for, what you kept, what you changed. Directing a tool is a decision.

---
Service density has larger body text to compensate for all of the parts of food service that would make an app on a handheld hard to view. Customers are likely in a low stress, stationary state where there isn't much going on around them. This means they can have smaller text. Service workers are constantly on the move and therefore it is harder to read the smaller text that comes with the comfortable or compact densities.

target-min doesn't get smaller with compact because it is a constant throughout all of the densities. It is a safety gate to keep elements compliant with accessibility needs. 

Component 1:  
List Row  
What it does:  
Displays information for the user to view and select.  
Variants:  
Basic - Heading only  
Detailed with secondary text - Heading with secondary text  
With trailing price - Heading with secondary text and a price on the side.  
States:   
Default - background is transparent with a small surface/subtle outline on the bottom of the item.   
Hover - color changes to surface-subtle when mouse hovers.  
Focus - outline with border-focus with a width of focus-ring-width and an offset of focus-ring-offset.  
Active - surface-subtle background color.  
Disabled - background color becomes surface/subtle with a 0.5 opacity.  
Selected - surface-brand-subtle background, outline to the left with border interactive-default. There is a hover variant that does not change anything, as the background is the only property declared and it stays the same.  
Tokens used:   
space-inline-md, list-row-min-height, space-inset-sm, space-inset-md, border-subtle, surface-subtle, surface-brand-subtle, focus-ring-width, border-focus, focus-ring-offset, interactive-default, list-row-leading--size, radius-full, text-secondary, type-body-size, type-body-line, type-label-weight, text-primary, type-caption-size, type-caption-line, type-caption-weight, space-gap-sm, text-tertiary, type-caption-size, type-caption-line, target-min, radius-sm.  
What surprised me:   
This component seemed very simple at first glance, however once I looked into the CSS and saw what when into it I was amazed at how many tokens and states go into this component.   

Component 2:  
Stepper  
What it does:  
Allows the user to enter a number via increment and decrement buttons. 
Variants: N/A. 
States:  
Default - Contains a background color of surface-raised as well as a thin border. Has two buttons on either side, one to increment the number and another to decrement the number. The buttons have a hover, active, and focus state. Hover changes the button to surface-subtle when hovered over, active changes the color to interactive-subtle, and focus adds a focus ring that is border-focus color and is focus-ring-width in width.  
Min reached - the decrement button is disabled and can no longer be pressed.  
Max reached - the increment button is disabled and can no longer be pressed.  
Fully disabled - the stepper cannot be incremented or decremented. Color changes to surface-subtle and border-subtle.  
Tokens used:  
stepper-total-width, border-default, radius-sm, surface-raised, stepper-button-size, target-min, type-body-size, type-label-weight, text-primary, surface-subtle, interactive-subtle, focus-ring-width, border-focus, stepper-value-width, type-body-size, type-body-line, type-label-weight, text-disabled, border-subtle.  
What surprised me:  
I didn't think about the need for a state to disable the increment and decrement buttons until I looked at the source and saw the states. It made sense when I saw it, but it did not come to mind at first.   


## 2026-10-13 - Created 5 Task Script

**What I decided: The tasks that I would have my testers complete**  
**Why: I would like for them to encounter the ticket's problem head-on, and these tasks will bring them to it.**  
**What I gave up: n/a**. 
**What would change this: If there was another piece to the puzzle, I would alter the tasks to include this as well.**  

## 2026-11-4 - Gap Closure

Week 2 Studio A: Gap Closure  

Gap 1: The Missing Number  

The Gap: The specific percentage of abandoned checkouts, and how much they have grown since before the March change.  
What I found: The number of abandoned carts has grown from 24% to 29% after the change in March. No step-level breakdown is available according to Dev.  
Source: PM Pack Metrics confirmed with Dev.  
What it changes: This number is very dramatic and demands a fix to encourage customers to complete their purchases without confusion or frustration about where fees are coming from. By adding this metric, it makes the severity of the problem more apparent. Not knowing where specifically customers leave in the checkout process is a handicap, and I will have to monitor that.  

Gap 2: The solution disguised as a problem  

What the ticket asks for: Running breakdown added to the cart.  
The problem underneath it: Customers see a total price on screen that they can’t account for and, feeling misled or surprised by the fees, abandon the checkout process.  
How I know they are different: By only giving this proposed solution, ideas for simpler solutions are not in the equation. By presenting the problem at hand instead, there is more room for these ideas.  
Does the proposed solution address the real problem? Partly. It would technically solve the problem by showing the user the fees up front and eliminate any surprises, however this would be difficult to implement without the screen becoming cluttered. I think there are more elegant solutions to be explored here.  

Gap 3: The unstated constraint  

The constraint: Legal compliance changes in March require fees to be shown before the charge via an itemized cost breakdown.   
Where I found it: PM Pack Constraint Registry. 
What it rules out: Hiding fees within the cost of food items, one-tap checkout, explaining the fees after the customer pays, lumping fees together.  

## 2026-11-13 - Three Options

Tradeoff Table:

|   | Option 1 | Option 2 | Option 3 |
|---|---|---|---|
| In one sentence | Shows the user the restaurant fee amount up front and provides a persistent cart breakdown that updates with new items added to cart. | Discloses the fee percentage upfront and shows a total breakdown when the user views the cart, which replaces the total card. | Provides an expandable cart breakdown which the user clicks a button to view. |
| What it costs the system, including build effort | Costs screen space and time for math calculations live on the screen | Requires a component to be altered on the cart screen | Requires the user to press another button, and also might require a new component to make an expandable card |
| What it assumes | That the user will not mind the clutter in exchange for transparency | That the user will be okay waiting until the cart screen to view the total | That the user will press the button and expand the breakdown themselves |
| What would kill it | Not updating the fee and taxes properly when items are added to cart | The fee disclosure at the start not accurately depicting the percentage or being present when the restaurant has no service fee | If the button to expand the total does not function properly |


## 2026-11-19 - Direction and constraint

I am choosing Option number two, as it is the most logical choice out of the three for a solution according to my previous tests. Two out of three participants in my preference test appreciated both the space-saving design, and the transparency of the screen. Additionally, during my Week 2 sessions, the participants were unaware of any fees that were added to their order. I feel that having it right above the total near the button to continue would draw customers to see where their money is going more clearly.  

What the data doesn't tell me is whether or not the lack of a sooner breakdown is the reason that customers are dropping off of their orders. I cannot figure out from preference tests alone if this would encourage users to continue their order.  

Something that would have changed my decision is if more of my participants were in favor of a more transparent and up-front option  in exchange for more screen space. If this were the case, I might be more inclined to choose option 1. The other two choices will be deferred.  

The direction could be affected by the switch from compact to comfortable when moving from mobile to computer. It is also affected by restaurants configuring their own fee percentages and must update to compensate.  

Clarifying question: Which cart element would be best to demote or collapse so the fee breakdown stays visible at both widths?  

If I get no response, I would assume that the total card would be the best to eliminate. I would take the total card and make it into the new breakdown card.    

The trade-off is that an element would have to be removed or diminished in place of the breakdown to keep it visible in both densities. In the case of the total card, it may make it less likely for the customer to understand what the full cost is in the cart screen.  

This could be undone, by bringing the component back to its original state.   

# 2026-11-22 - Full Fidelity

Figma link: https://www.figma.com/design/BhcSucNPjczvAN56KThJcT/Full-Fidelity-Solution?node-id=2012-2&t=gliXYOly3RTsilFV-1  

Primary device: Phone  
Secondary device: Tablet/Computer  

States:  
Menu View - 0% fees  
Cart view - 0% fees, Empty cart  

Strings the change introduces: "*Includes a 12% restaurant service fee". The cart breakdown string can be taken from the original later breakdown.  

My Week 6 Sessions:  
P1 - 11/30 @ 8pm  
P2 - 11/31 @ 8pm

# 11/30/26 - The Build

I used Bolt to generate my build. 

Context Pack: https://www.figma.com/design/rmy5VwKKT0Zn1andkPUctI/Context-Pack?node-id=1-9&t=oLxfRFbEfIora0ly-1  

Unfortunately, I could not find the update code, so I could not update Rail.  

One-shotting worked to get a screen up and running. It was not ideal for creating perfectly formatted flows, however it would get something started. I had to piecework to fine-tune the details. Spacing, alignment, most of it wasn't perfect at first. One-shotting prompts is a great way to get pen to paper, while piecework is often necessary for fine-tuning the results.

Drift audit

1:  
What's different? - Background color is not the same as my design (surface/default), as it is the same as the cards on it.  
Whose fault? - I did not specify for bolt to add the surface/default to the background.  
What did you do? - I kept it this way. The borders around the cards provide differentiation between the cards and the background.  

2:  
What's different? - Order again layout is different, the button is underneath the previous order. 
Whose fault? - I never prompted it to move the button, as I think it look fine.  
What did you do? - Kept it. It looks fine and doesn't compromise the space too much. Besides, if a user wants to navigate faster, they can skip to sections with the tabs.

3. 
What's different? - Very small settings gear in the top corner. Click it to alter the percentage.
Whose fault? - Me, I did not think about this feature until after I started building. I wanted a discreet way to test the math and the disclosure.  
What did you do? - Kept of course, I implemented that on purpose.  

4.  
What's different? - Menu items are in a grid layout in compact, and the way the order review screen's layout looks.  
Whose fault? - AI defaulted to this layout, however I did not correct it.  
What did you do? - Kept it. I liked how it looked and preferred it to how I designed it in Figma.

5.  
What's different? - the "ready in about 20 mins" message is above the menu header.  
Whose fault? - I never moved it after Bolt placed it there. I thought it was a fine placement.  
What did you do? - Kept it, I think it makes sense to have it right under the Pickup text and the address.


# 12/9/2026 - Iterate and Propose  

** Screenshots of the before and after will be provided in my Figma link  

The 2 changes I made:  
1. Made the order again card less prominent to eliminate confusion in customers. Both of my participants asked if they were supposed to click the button, which led me to conclude that the card was too in the customer's face.
2. I added an info icon that the user can click within the cart breakdowns which shows a toast component explaining what the service fee goes towards. This will clear up any confusion.  

What I decided to keep - The percentage remains at 12% for the sake of simplicity. It would be difficult to implement a way for the percentages to change dynamically, and it would require actual input from a real restaurant to make it happen authentically. Additionally, only one participant made mention of the percentage.  

Original specifications used:  

Tokens used:
colors - surface/default (#faf9f7), surface/raised (#ffffff), surface/subtle (#f3f1ee), border/default (#ddd9d3), interactive/default (#c93d12), text/primary (#231f1c), text/secondary (#524c46), text/disabled (#a9a29a), text/error (#b91c1c), text/link (#a5300e)  
text - type/caption/size (13px), type/label/size (14px), type/body/size (16px), type/heading/size (20px), type/display/size (32px)
radius - radius/sm (6px), radius/md (12px)  
misc - target/min (44px), target/comfortable (48px)  
Components used: 
Button, Stepper, Select, Checkbox, Card, Dialog, Toast, Tabs.  
Screen:  
Menu is shown to customer via cards. When customer interacts with the card, a dialog comes to customize the item. User then adds the item to cart. User presses a button to view their order. A service fee with a range of 0-12% is added to the order as it is made.


Spec changes:

"A service fee which could be anywhere between 0-12% (chosen by the restaurant) is added to the order as it is made."  
This is an amendment that I am making to the original gap closure I implemented in the stranger test. I was not clear enough in my wording and wanted it to be read correctly.  

"Cents must be included in the pricing, regardless of decimal count (formatted as $0.00)."  
This is for uniformity between prices. Some prices are whole numbers and appear simply as $14 for example, while others are $14.50. I want to eliminate any inconsistencies within the build.

"Special instructions input must be available in customization screen for dietary restrictions."  
This was a glaring miss in the build, in my opinion. It makes it much less accessible for those with allergies or restrictions to not have this feature in the build. A user should be able to disclose any allergies for their own safety, and restrictions for their preference.  

"The program should also cater to both desktop and mobile users."  
Something that I want to implement to fulfill the need to fill both markets with the program. The app should be able to switch depending on the density.

The build that I was presented appeared to be much more polished and closer to the Rail design system than it was originally. It read my service fee sentence properly this time and did not add a slider, instead using a fee in the number range as I intended. The prices are evenly formatted and look uniform. The special instructions is now an input box so the user can enter it freely. The app looks great in both portrait and landscape.  

Comparison of builds are in the Figma link.
