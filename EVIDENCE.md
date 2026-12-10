# Evidence

*Raw findings. Not summaries.*

Replace this placeholder in Week 1. Your token values from the parity check go in first.

**The rule:** somebody else should be able to open this file and audit your conclusions without asking you a question.

**What goes in:**

- **Forum quotes** with their source URL and date. The actual quote, not your paraphrase.
- **Per-participant session results.** One block per person: date, which round, how you ran it, task by task, what they did, what they said, where they stopped.
- **Consent records.** For a live session, that you read the line. For an asynchronous one, their "yes" reply with the date.
- **Coded themes**, with how many items fell into each.
- **Token values** from the Week 1 parity check, both sides.
- **Cancellations**, with the date you booked and the date they dropped.

**What doesn't:** conclusions, arguments, anything you have already interpreted. Those go in [DECISIONS.md](DECISIONS.md) or your Studio submission.

Keeping raw evidence separate from your reading of it is what lets you change your mind without losing the data.

---

## Week 1: Rail parity check

| Token | Figma value | `tokens.css` value | Agree? |
|---|---|---|---|
| text-secondary | #524C46 | #6E675F | no |
| type-label-line | 20px | 20px | yes |
| space-inset-md | 16px | 16px | yes |
| radius-full | 9999px | 9999px | yes |
| target-comfortable | 48px | 48px | yes |

Density:
This table records the values of each token changing based on density.
| Token | Comfortable | Compact | Service |
|---|---|---|---|
| type-body-size | 16px | 14px | 24px |
| space-inset-md | 16px | 12px | 24px |

Environment:
This table records target-min at each environment setting.
| Environment | Comfortable | Compact | Service |
|---|---|---|---|
| standard | 44px | 44px | 44px |
| high-glare | 56px | 56px | 56px |

---

Five Task Script:

1. You are ordering dinner for your family. Choose entrees and a drink for this order and add them to the cart.
2. Press "go to your order". Review your order on this screen.
3. Press "choose a pick up time. Enter a phone number.
4. Press "add a tip" and choose a suitable tip.
5. Choose your ideal payment method. Place order. Note any oddities you discovered during this process.

## Sessions

### P1 — 2026-11-07, round [1/2]

**Consent: Yes**  
**Setup: Gave them a session of Heard Guest**  
**Task 1: Started the order for family, adding items to the order with customizations - 3 minutes 5 seconds**  
**Task 2: Goes to review order - 32 seconds**  
**Task 3: Chose a pickup time. Entered phone number - 34 seconds**  
**Task 4: Add a tip - 11 seconds**  
**Task 5: Chose ideal payment method and submitted order - 35 seconds**  
**Total time: 4:47**  

### P2 — 2026-11-07, round [1/2]

**Consent: Yes**  
**Setup: Gave them a session of Heard Guest**    
**Task 1: Started the order for family, adding items to the order with customizations - 3 minutes 39 seconds**  
**Task 2: Goes to review order - 35 seconds**  
**Task 3: Chose a pickup time. Entered phone number - 45 seconds**  
**Task 4: Add a tip - 10 seconds**  
**Task 5: Chose ideal payment method and submitted order - 39 seconds**  
**Total time 5:08**  

Three specific moments within the study:  

1. P1 exclaims that the prices are high multiple times. He notes the extra charges for customization items. He was able to customize the items how he likes, however he was not a fan of how expensive it was to do so. He chalked it up to being "today's prices".  
2. Both participants got through the app without help. It went slower for P2 as she is slightly less computer-literate than P1. She had issues figuring out how to scroll at first which slowed her down, however she figured it out.  
3. P2 was going to order a Baja Fish taco, however exclaimed that "They don't have what I want, that sucks!" The item she was going to order was out of stock with no explanation.  
4. P1 pointed out that the character limit on the comment box may be limiting to some. he also mentioned that there was no way to customize the pickup time, which confused him.

Both people verbalized concerns about pricing of the food and drink and customization fees. They were not sure why the prices ended up being so high after adding to cart. The lack of transparency has an effect on this result, as the fee is added unbeknownst to the customer until the very end.  

The framed problem:  
Users who order for the first time or only once in a while do not have an understanding of where extra costs come from between the price listed on the menu and the total displayed with the cart. The itemized total being so far down in the order process fails to inform users on where their money is going until the transaction is nearly complete, leaving them in the dark. In my sessions, both participants didn't know why the prices of the items end up so high, and they didn't know what it was for until the very end. It violates the Visibility of System Status heuristic by keeping the true nature of the fees hidden until three taps after adding an item to cart.  

Success Measure: No mention of prices within testing and no double takes at the amount being higher than the regular price. 

## Sessions (Week 6)
*These are the same participants from Week 2.*  

### P1 — 2026-11-07, round [2/2]. 

**Consent: Yes**  
**Setup: Gave them a session of Heard Guest - on computer**  
**Task 1: Started the order for family, adding items to the order with customizations - 2 minutes 45 seconds**  
**Task 2: Goes to review order - 25 seconds**  
**Task 3: Chose a pickup time. Entered phone number - 10 seconds**  
**Task 4: Add a tip - 5 seconds**  
**Task 5: Chose ideal payment method and submitted order - 10 seconds**  
**Total time: 3:35**  

### P2 — 2026-11-07, round [2/2]

**Consent: Yes**  
**Setup: Gave them a session of Heard Guest - on computer**    
**Task 1: Started the order for family, adding items to the order with customizations - 2 minutes 55 seconds**  
**Task 2: Goes to review order - 25 seconds**  
**Task 3: Chose a pickup time. Entered phone number - 20 seconds**  
**Task 4: Add a tip - 10 seconds**  
**Task 5: Chose ideal payment method and submitted order - 15 seconds**  
**Total time 4:05**  

Notes:  
- Both participants asked if they should hit "order again". This leads me to believe that the card is too prominent and makes users think this is what they have to pick.  
- Both users wanted to know what the service fee was, telling me that clarification is necessary, perhaps in a tooltip?  
- One person asked why the percentage was 12% and it was too high.  

Success Measure: No mention of prices within testing and no double takes at the amount being higher than the regular price. 

Results: Both participants mentioned that it is expensive, one being shocked that the service fee is so high. While my success measure did not get met, I do believe that this result has some merit. They were able to see clearly what the fees are and were able to recognize what they were, which leads me to believe there was some improvement in the build. They did not double take at it being higher, they instead understood where the extra cost was coming from, which led them to mention the fees. So, half of my measure was met.  

Did I hit it? Partially - They mentioned the prices and fees being high, which fails the first part, however they were not shocked by it, rather noticing the service fee earlier. This made it a partial success.  

### Confounds  

1. Participants - I used the same 2 participants from the last round. The participants are similar in age, being in their early 50's, however P1 is more technically literate as he works with computers. P2 is less comfortable with computers and has more trouble navigating.  
2. Synthetic Data - The pickup time is still the same stagnant screen as the previous flow, which makes that screen move quicker.
3. Scope - There are 6 screens covered by the build, and I believe everything covered within the current version is covered within mine.  
4. Missing business reality - Receipts, real text confirmations, dynamic changes in service fee percentage.
5. Tester Expectations - They were forgiving about certain elements such as there being placeholders in certain places such as the pickup time.  
6. Moderator effect - I tried my best to not have any effect on their testing, and tried to be objective. However they mostly already knew where to go from the other build test.  
7. Different densities were tested - I used the comfortable density last time as that was the only density available to me for guest. This run, they used compact density on full screen. This made the test less fair as they were using two different contexts - one for mobile and one for computer.  
8. Similarity in the runs - Both participants asked about hitting "order again", leading me to believe it should not have been as prominent as it was.  

I believe part is the design, but there might be some elements of the results being affected by these confounds, particularly the change in device view and the fact these participants have gone through the flow before.  

Framing sentence: Before this could ship, we'd need to run the program with multiple fresh, unfamiliar participants measuring how many drop off in the order and where they do so, if they choose to do so, and the result that would settle it is if it is lower than it was previously measured in the ticket, and if the spot is earlier than the final screen, showing that the fees themselves were the culprit rather than the surprise.
