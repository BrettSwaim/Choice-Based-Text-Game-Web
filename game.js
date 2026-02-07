/**
 * Sammy's Inheritance - A Text Adventure
 * Original game by Paige Burns (C++)
 * Web adaptation in HTML/CSS/JS
 */

// === Inventory System ===
const inventory = {
    "Cassette": { has: false, icon: "\uD83D\uDCFC", desc: "There is tape stuck to the front. It reads: 'Pilot'." },
    "Attic Key": { has: false, icon: "\uD83D\uDD11", desc: "A copper key. It looks like it fits into the ATTIC lock." },
    "Basement Key": { has: false, icon: "\uD83D\uDDDD\uFE0F", desc: "A small, silver key that looks like it fits into the BASEMENT lock." },
    "Book Scrap 1": { has: false, icon: "\uD83D\uDCC4", desc: "It reads: 'The next day, a wolf happened to pass by the lane where the three little pigs lived and he saw the straw house, and he smelled the pig inside. He thought the pig would make a mighty fine meal and his mouth began to water.'" },
    "Grandma's Letter": { has: false, icon: "\u2709\uFE0F", desc: "A letter instructing you to stay in her house for a few days, before deciding on selling it or not." },
    "Book Scrap 2": { has: false, icon: "\uD83D\uDCC4", desc: "It reads: 'So he knocked on the door and said: Little pig! Little pig! Let me in! Let me in! But the little pig saw the wolf's big paws through the keyhole, so he answered back:'" },
    "Sticky Note": { has: false, icon: "\uD83D\uDCDD", desc: "(208) 886-0178" },
    "Flashlight": { has: false, icon: "\uD83D\uDD26", desc: "This seems like it'll come in handy!" },
    "Gaming Magazine": { has: false, icon: "\uD83D\uDCF0", desc: "The front page shows a cheat code to skip past a hard level in a retro game." },
    "Andy's Journal": { has: false, icon: "\uD83D\uDCD3", desc: "The pages at the back... are strange to say the least." },
    "Obituaries": { has: false, icon: "\uD83D\uDCDC", desc: "Two obituaries. The first man died in 1979, the other died in 1980." },
};

function giveItem(name) {
    if (!inventory[name]) return;
    inventory[name].has = true;
    updateInventoryUI();
}

function hasItem(name) {
    return inventory[name]?.has === true;
}

function getItemCount() {
    return Object.values(inventory).filter(i => i.has).length;
}

function updateInventoryUI() {
    const count = getItemCount();
    const countEl = document.getElementById('inventory-count');
    const btnEl = document.getElementById('inventory-btn');

    if (count > 0) {
        btnEl.style.display = 'flex';
        countEl.style.display = 'flex';
        countEl.textContent = count;
    }
}

function renderInventoryList() {
    const list = document.getElementById('inventory-list');
    list.textContent = '';

    const items = Object.entries(inventory).filter(([, v]) => v.has);

    if (items.length === 0) {
        const empty = document.createElement('p');
        empty.className = 'inventory-empty';
        empty.textContent = 'Your pockets are empty.';
        list.appendChild(empty);
        return;
    }

    items.forEach(([name, item]) => {
        const el = document.createElement('div');
        el.className = 'inventory-item';

        const iconSpan = document.createElement('span');
        iconSpan.className = 'item-icon';
        iconSpan.textContent = item.icon;

        const nameSpan = document.createElement('span');
        nameSpan.className = 'item-name';
        nameSpan.textContent = name;

        el.appendChild(iconSpan);
        el.appendChild(nameSpan);
        el.addEventListener('click', () => showItemDetail(name, item));
        list.appendChild(el);
    });
}

function showItemDetail(name, item) {
    document.getElementById('item-modal-name').textContent = name;
    document.getElementById('item-modal-desc').textContent = item.desc;
    document.getElementById('item-modal').classList.add('active');
}

// === DOM References ===
const gameText = document.getElementById('game-text');
const gameChoices = document.getElementById('game-choices');
const locationTitle = document.getElementById('location-title');

// === Inventory Panel Bindings ===
document.getElementById('inventory-btn').addEventListener('click', () => {
    renderInventoryList();
    document.getElementById('inventory-panel').classList.add('open');
    document.getElementById('inventory-overlay').classList.add('active');
});

document.getElementById('close-inventory').addEventListener('click', closeInventory);
document.getElementById('inventory-overlay').addEventListener('click', closeInventory);

function closeInventory() {
    document.getElementById('inventory-panel').classList.remove('open');
    document.getElementById('inventory-overlay').classList.remove('active');
}

document.getElementById('item-modal-close').addEventListener('click', () => {
    document.getElementById('item-modal').classList.remove('active');
});

// === Display Helpers ===
function clearGame() {
    gameText.textContent = '';
    gameChoices.textContent = '';
}

function setLocation(name) {
    locationTitle.textContent = name;
}

function addNarrative(text) {
    const p = document.createElement('p');
    p.className = 'narrative';
    p.textContent = text;
    gameText.appendChild(p);
}

function addDialogue(speaker, text, type) {
    type = type || 'npc';
    const div = document.createElement('div');
    div.className = 'dialogue ' + type;

    const speakerSpan = document.createElement('span');
    speakerSpan.className = 'speaker';
    speakerSpan.textContent = speaker;

    const speechSpan = document.createElement('span');
    speechSpan.className = 'speech';
    speechSpan.textContent = '"' + text + '"';

    div.appendChild(speakerSpan);
    div.appendChild(speechSpan);
    gameText.appendChild(div);
}

function addTimestamp(text) {
    const div = document.createElement('div');
    div.className = 'timestamp';
    div.textContent = text;
    gameText.appendChild(div);
}

function addItemPickup(itemName) {
    giveItem(itemName);
    const div = document.createElement('div');
    div.className = 'item-pickup';
    const icon = inventory[itemName]?.icon || '\uD83D\uDCE6';
    div.textContent = icon + ' You received: ' + itemName;
    gameText.appendChild(div);
}

function addThought(text) {
    const p = document.createElement('p');
    p.className = 'sammy-thought';
    p.textContent = text;
    gameText.appendChild(p);
}

function addBreak() {
    const span = document.createElement('span');
    span.className = 'scene-break';
    span.textContent = '\u00B7 \u00B7 \u00B7';
    gameText.appendChild(span);
}

function addChoice(label, callback) {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = label;
    btn.addEventListener('click', function() {
        clearGame();
        callback();
    });
    gameChoices.appendChild(btn);
}

function addContinue(callback) {
    const btn = document.createElement('button');
    btn.className = 'continue-btn';
    btn.textContent = 'Continue...';
    btn.addEventListener('click', function() {
        clearGame();
        callback();
    });
    gameChoices.appendChild(btn);
}

// === Helper: Build email content safely ===
function buildEmailBlock() {
    const emailDiv = document.createElement('div');
    emailDiv.style.cssText = 'background: var(--bg-hover); border: 1px solid var(--border); border-radius: var(--radius); padding: 20px; margin: 12px 0;';

    const subject = document.createElement('p');
    subject.style.cssText = 'font-family: Inter, sans-serif; font-size: 0.8rem; color: var(--text-dim); margin-bottom: 8px; text-transform: uppercase; letter-spacing: 1px;';
    subject.textContent = "Subject: Samantha Moore's Will";
    emailDiv.appendChild(subject);

    const lines = [
        "Hello,",
        "I am Ava Pearson, your grandmother's estate attorney. I am contacting you about the house you have received in your grandmother's will. The property at 989 6th St, Welstead, Idaho, which has been willed to you.",
        "Please contact me at (***) ***-**** to set up a meeting time so we can discuss this portion of the estate left to you.",
    ];
    lines.forEach(function(line) {
        const p = document.createElement('p');
        p.style.marginBottom = '12px';
        p.textContent = line;
        emailDiv.appendChild(p);
    });

    const sig = document.createElement('p');
    sig.textContent = 'Sincerely,';
    emailDiv.appendChild(sig);

    const name = document.createElement('p');
    const em = document.createElement('em');
    em.textContent = 'Ava Pearson';
    name.appendChild(em);
    emailDiv.appendChild(name);

    return emailDiv;
}

// === Helper: Build title screen safely ===
function buildTitleScreen() {
    const wrapper = document.createElement('div');
    wrapper.style.cssText = 'text-align: center; padding: 60px 0 40px;';

    const h1 = document.createElement('h1');
    h1.style.cssText = "font-family: 'Crimson Text', serif; font-size: 2.4rem; color: var(--text); margin-bottom: 8px; font-weight: 600;";
    h1.textContent = "Sammy's Inheritance";
    wrapper.appendChild(h1);

    const subtitle = document.createElement('p');
    subtitle.style.cssText = 'color: var(--text-dim); font-size: 1.1rem; font-style: italic; margin-bottom: 8px;';
    subtitle.textContent = 'A Text-Based Escape Room';
    wrapper.appendChild(subtitle);

    const author = document.createElement('p');
    author.style.cssText = "color: var(--text-dim); font-size: 0.85rem; font-family: 'Inter', sans-serif;";
    author.textContent = 'by Paige Burns';
    wrapper.appendChild(author);

    return wrapper;
}

// === GAME SCENES ===

function startMenu() {
    setLocation('');
    clearGame();
    gameText.appendChild(buildTitleScreen());
    addChoice('Start Game', samHouse);
}

// === SAM'S HOUSE ===
function samHouse() {
    setLocation("Sammy's Room");

    addNarrative("You wake up in your room. Sun filtering in past your curtains. Your eyes still sting from crying.");
    addBreak();

    addChoice('Check Inventory', function() {
        renderInventoryList();
        document.getElementById('inventory-panel').classList.add('open');
        document.getElementById('inventory-overlay').classList.add('active');
        clearGame();
        samHouse();
    });
    addChoice('Use Computer', computer);
}

// === COMPUTER ===
function computer() {
    setLocation("Computer");

    addNarrative("You sit down at your desk. The screen flickers to life.");
    addBreak();
    addNarrative("You have 1 new email.");

    addChoice('Check Email', call1);
    addChoice('Go Back', samHouse);
}

// === EMAIL / CALL ===
function call1() {
    setLocation("Email");

    addNarrative("New Message:");
    addBreak();
    gameText.appendChild(buildEmailBlock());

    addContinue(call1Part2);
}

function call1Part2() {
    setLocation("Phone Call");

    addDialogue("Sammy", "So... she left me the house and EVERYTHING inside?", "sammy");
    addDialogue("Ava Pearson", "Yes, she also left you a note. In the will, she wanted me to give it to you in person.", "ava");
    addDialogue("Sammy", "Her funeral is in 3 days. It's in the next town over from where the property is... I think... I can meet you there.", "sammy");
    addDialogue("Ava Pearson", "That sounds alright to me. I'll see you then, Ms. Samantha.", "ava");
    addDialogue("Sammy", "Sammy... please call me Sammy...", "sammy");
    addBreak();

    addChoice('Attend Funeral', funeralRoom);
}

// === FUNERAL ===
function funeralRoom() {
    setLocation("Funeral");

    addTimestamp("Funeral \u2014 14:00, April 16th, 2024");
    addNarrative("The room is filled with quiet murmurs and the scent of lilies. Familiar and unfamiliar faces fill the space.");
    addBreak();
    addNarrative("Who do you speak to?");

    addChoice('Speak to Relatives', funeralRelative);
    addChoice('Speak to Ava Pearson', funeralAva);
}

// === RELATIVES ===
function funeralRelative() {
    setLocation("Funeral \u2014 Relatives");

    addNarrative("There are numerous cousins, aunts, uncles, and some people you have never met spread throughout the room.");
    addNarrative("Your attention is drawn to your parents, who seem to be talking to a great-aunt you met once.");
    addNarrative("You can also see your favorite aunt and uncle, who appear to have only just arrived.");
    addBreak();

    addChoice('Talk to Mom', funeralMom);
    addChoice('Talk to Dad', funeralDad);
    addChoice('Talk to Aunt Caroline', funeralAunt);
    addChoice('Talk to Uncle Morris', funeralUncle);
    addChoice('Go Back', funeralRoom);
}

function funeralMom() {
    setLocation("Funeral \u2014 Mom");

    addDialogue("Mom", "Sammy, how are you doing baby?", "npc");
    addDialogue("Sammy", "Hi Mom. I'm doing ok, how are you doing?", "sammy");
    addDialogue("Mom", "Oh, fine. Your father and I have been busy. Your grandmother never wanted a big funeral. We tried to keep everything small, funerals are so expensive these days though.", "npc");
    addDialogue("Mom", "It was more expensive than your grandfather's funeral, at least.", "npc");

    addContinue(funeralRelative);
}

function funeralDad() {
    setLocation("Funeral \u2014 Dad");

    addDialogue("Dad", "Hey Sammy, you doing alright?", "npc");
    addDialogue("Sammy", "Hi Dad. Ya I'm ok. What about you?", "sammy");
    addDialogue("Dad", "I'm doing alright. Just trying to be there for your mother. Did the estate attorney talk to you yet?", "npc");
    addDialogue("Sammy", "Ya we spoke on the phone. Grandma gave me the house. I plan on checking it out tomorrow, and staying there... to look through everything.", "sammy");
    addDialogue("Dad", "Let me know if you need any help.", "npc");

    addContinue(funeralRelative);
}

function funeralAunt() {
    setLocation("Funeral \u2014 Aunt Caroline");

    addDialogue("Aunt Caroline", "Sammy! How are you doing sweetheart?", "npc");
    addDialogue("Sammy", "Hi Auntie Carol. I'm doing... ok.", "sammy");
    addDialogue("Aunt Caroline", "Oh, honey, I know this is probably so difficult for you. I know it is for me and your mother.", "npc");
    addDialogue("Sammy", "Ya... ya...", "sammy");

    addContinue(funeralRelative);
}

function funeralUncle() {
    setLocation("Funeral \u2014 Uncle Morris");

    addDialogue("Uncle Morris", "Hey Sam, how're you holding up? I know you two were close. Closer than your cousins were to her.", "npc");
    addDialogue("Sammy", "I guess I'm doing alright. I'm just mad that I didn't get to say good-bye... Y'know?", "sammy");
    addDialogue("Uncle Morris", "Ya that's understandable.", "npc");
    addDialogue("Uncle Morris", "Look kid... I'm sure she knew. That you would've wanted to be there. Her goddamn caretaker didn't tell any of us. She knows we ALL would've been there if we were told about how... bad... she was doing.", "npc");
    addDialogue("Sammy", "...", "sammy");

    addContinue(funeralRelative);
}

// === AVA AT FUNERAL ===
function funeralAva() {
    setLocation("Funeral \u2014 Ava Pearson");

    addDialogue("Ava Pearson", "Ms. Madison, I see you've arrived. Would you like to discuss the letter now?", "ava");
    addDialogue("Sammy", "Yes, please.", "sammy");
    addDialogue("Ava Pearson", "Alright.", "ava");
    addDialogue("Ava Pearson", "She left you this envelope. The keys to her house are inside. She also gave me explicit instructions that you should open the letter after the funeral.", "ava");
    addDialogue("Sammy", "Oh. I see. Thank you...", "sammy");
    addDialogue("Ava Pearson", "I am sorry for your loss, Ms. Madison. Let me know if I can assist you in any manner regarding the property or the things inside.", "ava");

    addBreak();
    addItemPickup("Grandma's Letter");
    addNarrative("You can now enter the property.");

    addContinue(grandHouse);
}

// === GRANDMA'S HOUSE - FRONT ROOM ===
function grandHouse() {
    setLocation("Grandma's House \u2014 Front Room");

    addNarrative("You enter into your grandmother's house. It's the same as you remember from the last time you visited.");
    addNarrative("In front of you is the entry table. On top are TWO keys \u2014 one is silver and the other is copper.");
    addBreak();

    if (hasItem("Basement Key")) {
        addThought("There isn't anything to pick up. You already have the keys she left you.");
        addContinue(grandMain);
    } else {
        addChoice('Grab the Keys', function() {
            clearGame();
            setLocation("Grandma's House \u2014 Front Room");
            addItemPickup("Basement Key");
            addItemPickup("Attic Key");
            addBreak();
            addNarrative("You leave the front room and walk into the main hall.");
            addContinue(grandMain);
        });
        addChoice('Leave them', function() {
            clearGame();
            setLocation("Grandma's House \u2014 Front Room");
            addNarrative("You leave the front room and walk into the main hall.");
            addContinue(grandMain);
        });
    }
}

// === GRANDMA'S HOUSE - MAIN HALL ===
function grandMain() {
    setLocation("Grandma's House \u2014 Main Hall");

    addNarrative("You stand in the main hall. The house is quiet, dust motes drifting in the afternoon light. Several doors lead to different parts of the house.");
    addBreak();

    addChoice('Front Room', grandHouse);
    addChoice('Bedroom', grandBed);
    addChoice('Attic', function() {
        if (hasItem("Attic Key")) {
            clearGame();
            grandAttic();
        } else {
            clearGame();
            setLocation("Grandma's House \u2014 Main Hall");
            addNarrative("You try to open the door but it's locked.");
            addContinue(grandMain);
        }
    });
    addChoice('Basement', function() {
        if (hasItem("Basement Key")) {
            clearGame();
            setLocation("Grandma's House \u2014 Basement");
            addNarrative("You unlock the basement door and descend the creaking stairs into the darkness below...");
            addThought("This part of the story hasn't been written yet.");
            addContinue(grandMain);
        } else {
            clearGame();
            setLocation("Grandma's House \u2014 Main Hall");
            addNarrative("The door doesn't budge. It's locked.");
            addContinue(grandMain);
        }
    });
}

// === BEDROOM ===
function grandBed() {
    setLocation("Grandma's House \u2014 Bedroom");

    addNarrative("You enter your grandmother's bedroom. This is where you will be sleeping during your stay.");
    addNarrative("The bed is neatly made, and it still smells like her.");
    addBreak();

    addChoice('Sleep', function() {
        clearGame();
        setLocation("Grandma's House \u2014 Bedroom");
        if (hasItem("Flashlight")) {
            addNarrative("You drift off to sleep, your grandmother's scent all around you...");
            addThought("The next chapter hasn't been written yet.");
            addContinue(grandMain);
        } else {
            addNarrative("You can't sleep yet. You feel like you're missing something.");
            addContinue(grandBed);
        }
    });
    addChoice('Return to Hall', grandMain);
}

// === ATTIC ===
function grandAttic() {
    setLocation("Grandma's House \u2014 Attic");

    addNarrative("You enter into the attic. Dust motes are visible in the sunlight that comes from the single window facing the front of the house.");
    addNarrative("There are boxes littering the place, but luckily they seem to be organized and labeled.");
    addBreak();

    addChoice("'Pilot' Boxes", pilotBox);
    addChoice("'Kids' Boxes", kidsBox);
    addChoice("'Richard' Boxes", richBox);
    addChoice('Return to Hall', grandMain);
}

// === PILOT BOXES ===
function pilotBox() {
    setLocation("Attic \u2014 'Pilot' Boxes");

    addNarrative("There are three boxes, taped and labeled as 'Pilot'.");
    addThought("I remember that Grandma told me about a cartoon she had worked on when my Mom was little. This must be the stuff they used to make the pilot episode of the show.");
    addBreak();

    addChoice('Search Box 1', function() {
        clearGame();
        setLocation("Attic \u2014 Pilot Box 1");
        addNarrative("The box is filled with paper, pencils, and very old paint. There doesn't appear to be much here except for what was used to make the first episode.");
        addThought("I wonder if there are more episodes in the basement?");
        addContinue(pilotBox);
    });

    addChoice('Search Box 2', function() {
        clearGame();
        setLocation("Attic \u2014 Pilot Box 2");
        if (hasItem("Andy's Journal")) {
            addNarrative("You already grabbed the journal. There isn't anything else of interest in this box.");
        } else {
            addNarrative("After a quick search, you find a journal with a name you don't recognize on it. 'Andy' is not the name of any relative that you know of...");
            addItemPickup("Andy's Journal");
        }
        addContinue(pilotBox);
    });

    addChoice('Search Box 3', function() {
        clearGame();
        setLocation("Attic \u2014 Pilot Box 3");
        if (hasItem("Cassette")) {
            addNarrative("You grabbed the cassette from this box already. There isn't anything else of interest.");
        } else {
            addNarrative("Sitting at the top of the box is a cassette tape labeled as 'Pilot'. This must be the actual cartoon your grandmother made!");
            addItemPickup("Cassette");
        }
        addContinue(pilotBox);
    });

    addChoice('Back to Attic', grandAttic);
}

// === KIDS BOXES ===
function kidsBox() {
    setLocation("Attic \u2014 'Kids' Boxes");

    addNarrative("There are four boxes, taped and labeled as 'Kids'.");
    addThought("These must be Mom and Aunt Caroline's things from when they were younger. I know they took a lot of their stuff with them when they moved out, so this must be the rest of the things they left.");
    addBreak();

    addChoice('Search Box 1', function() {
        clearGame();
        setLocation("Attic \u2014 Kids Box 1");
        if (hasItem("Book Scrap 1")) {
            addNarrative("You already found the ripped-out page of a book in here.");
        } else {
            addNarrative("You find the page of a children's book that has very clearly been ripped out. The page is ripped in half, leaving just the text.");
            addItemPickup("Book Scrap 1");
        }
        addContinue(kidsBox);
    });

    addChoice('Search Box 2', function() {
        clearGame();
        setLocation("Attic \u2014 Kids Box 2");
        addNarrative("This box doesn't appear to have anything interesting inside. It does have some old doll clothes though!");
        addThought("I wonder if Mom would want these back?");
        addContinue(kidsBox);
    });

    addChoice('Search Box 3', function() {
        clearGame();
        setLocation("Attic \u2014 Kids Box 3");
        addNarrative("Nothing of importance here, except for Aunt Caroline's baby photos. She looked so cute!");
        addThought("I think I should give these back to her.");
        addContinue(kidsBox);
    });

    addChoice('Search Box 4', function() {
        clearGame();
        setLocation("Attic \u2014 Kids Box 4");
        if (hasItem("Gaming Magazine")) {
            addNarrative("You already found the magazine in this box. Moving deeper in, however, you find an Atari. Neat!");
        } else {
            addNarrative("In the box are toys and books. However, at the bottom you find a gaming magazine. You can't recognize the game from the front page but it looks like it's giving readers a cheat code to skip past a hard level!");
            addItemPickup("Gaming Magazine");
        }
        addContinue(kidsBox);
    });

    addChoice('Back to Attic', grandAttic);
}

// === RICHARD BOXES ===
function richBox() {
    setLocation("Attic \u2014 'Richard' Boxes");

    addNarrative("There are two boxes, taped and labeled as 'Richard'. That's your grandfather's name \u2014 these must be his belongings.");
    addThought("Grandma took it so hard when he died. I think Dad and Uncle Morris moved his things up here for her.");
    addBreak();

    addChoice('Search Box 1', function() {
        clearGame();
        setLocation("Attic \u2014 Richard Box 1");
        addNarrative("There are pictures of your grandfather in this box. Some are just of him, while others have the whole family.");
        addThought("I think I'll take this box home with me.");
        addContinue(richBox);
    });

    addChoice('Search Box 2', function() {
        clearGame();
        setLocation("Attic \u2014 Richard Box 2");
        if (hasItem("Obituaries")) {
            addNarrative("You already found the obituaries in this box. You can look at them in better detail later.");
        } else {
            addNarrative("In your grandfather's belongings are two pieces of paper. They appear to be obituaries, possibly for friends of his?");
            addItemPickup("Obituaries");
        }
        addContinue(richBox);
    });

    addChoice('Back to Attic', grandAttic);
}

// === START THE GAME ===
startMenu();
