// ───────────────────────────────────────────────
// QUESTION BANKS
// ───────────────────────────────────────────────
const Q = {
    friends: [
        "What's the most embarrassing thing that's ever happened to you in public?",
        "If you could only eat one food for the rest of your life, what would it be?",
        "What's a secret talent you've never shown anyone?",
        "What's the worst advice you've ever taken?",
        "If your life had a theme song, what would it be?",
        "What's the most ridiculous thing you've ever argued about?",
        "If you could swap lives with anyone for a day, who would it be?",
        "What's the weirdest dream you've ever had?",
        "What's something you've always wanted to try but haven't?",
        "If you could go back and change one decision in your life, what would it be?",
        "What's a movie or show you pretend to have seen but haven't?",
        "What's the most useless skill you're actually good at?",
        "If you won a million dollars, what's the first thing you'd do?",
        "What's the craziest dare you've ever accepted?",
        "What fictional world would you live in if you could?",
        "What's something people always get wrong about you?",
        "What's the best prank you've ever pulled?",
        "If you could only keep three apps on your phone, which ones?",
        "What's a childhood belief you held way too long?",
        "What's the most impulsive purchase you've ever made?",
        "If you had to eat one cuisine for a year, which would it be?",
        "What's your most irrational fear?",
        "What's the most spontaneous trip you've ever taken?",
        "What song could you listen to on repeat without getting bored?",
        "What's the last white lie you told?",
        "If you could be famous for anything, what would it be?",
        "What's the worst haircut you've ever had?",
        "If you could only speak in movie quotes, which movie would you choose?",
        "What's the most adventurous thing you've ever eaten?",
        "What's a skill you wish you had learned when you were younger?",
        "Would you rather know when you'll die or how you'll die?",
        "What's the best compliment you've ever received?",
        "If you had a talk show, who would be your first guest?",
        "What's the most overrated thing in the world, in your opinion?",
        "What's the funniest joke you know by heart?",
        "What's a trend you never understood?",
        "If you could only wear one color forever, what would it be?",
        "What's the longest you've gone without sleeping?",
        "What's your hot take about something everyone else loves?",
        "What is your spirit animal and why?",
        "If you could live in any decade, which would you choose?",
        "What's the most memorable meal you've ever had?",
        "What's something you do differently from most people?",
        "If you had to give a 5-minute TED talk right now, what's the topic?",
        "What's the strangest compliment you've ever given or received?",
        "If aliens visited Earth, what would you want to show them first?",
        "What's your go-to comfort activity when you're stressed?",
        "What's the most interesting Wikipedia rabbit hole you've fallen into?",
        "What movie ending would you change if you could?",
        "If you could speak any language instantly, which would it be?",
        "What's the most childish thing you still enjoy?",
        "What hobby have you always wanted to try but keep putting off?",
        "If you could time travel, where would you go first?",
        "What's the longest road trip you've ever taken?",
        "What's a rule you think everyone should live by?",
        "If your personality was a weather pattern, what would it be?",
        "What's the nicest thing a stranger has ever done for you?",
        "What's the worst decision you made on an impulse?",
        "If your friend group were a TV show, what would it be called?",
        "What's the most embarrassing song on your playlist?",
        "What's a place you've always wanted to visit?",
        "If you had to live without one modern technology, what would it be?",
        "What's the best advice you've ever ignored?",
        "What's a small thing that makes you irrationally happy?",
        "If you could have dinner with any historical figure, who would it be?",
        "What's the thing you're most proud of that no one knows about?",
        "What subject in school do you wish you'd paid more attention to?",
        "What's the most memorable concert or event you've attended?",
        "If your house was on fire and you could only grab three things, what would they be?",
        "What's the most useful thing you learned outside of school?",
        "What job would you be terrible at?",
        "If you could invent something, what would it solve?",
        "What's something you've changed your mind about recently?",
        "What's the weirdest food combination you secretly enjoy?",
        "If you could replace one of your senses with a superpower, what would it be?",
        "What's the best book you've ever read?",
        "What's your most controversial food opinion?",
        "If you could only listen to one music genre for a year, which one?",
        "What would you do with a totally free weekend with no responsibilities?",
        "What's something you've tried to quit but can't?",
        "What's the most creative thing you've ever done?",
        "If your name had to match your personality, what would it be?",
        "What makes a good friend, in your opinion?",
        "What memory from your childhood makes you laugh the most?",
        "What's a goal you've had for years but haven't started yet?",
        "What's your most used emoji and what does that say about you?",
        "What would your 10-year-old self think of you now?",
        "What's the silliest thing you've ever cried about?",
        "If you could rename any city, what would you call it?",
        "What's the best comeback you've ever used?",
        "What's a piece of advice your parents gave you that turned out to be wrong?",
        "If you were a kitchen appliance, which one would you be?",
        "What's the strangest habit you have?",
        "What's the most important life skill you think schools should teach?",
        "What is something you think is deeply overrated?",
        "If you could only visit one country outside your own, which would it be?",
        "What's the most creative excuse you've ever given?",
        "What sport would you compete in if you were in the Olympics?",
        "What was the name of your very first pet?",
        "What is your most embarrassing memory from elementary school?",
        "Which cartoon character did you have a crush on as a kid?",
        "What was the 'cool' thing to own when you were 10 years old?",
        "What was your favorite childhood snack that doesn't exist anymore?",
        "Who was your best friend in kindergarten?",
        "What was the most trouble you ever got into with your parents?",
        "Did you have an imaginary friend? If so, what was their name?",
        "What was your favorite Saturday morning activity?",
        "Which childhood toy do you wish you still had?",
        "What did you want to be when you grew up when you were 7?",
        "What was the first movie you remember seeing in a theater?",
        "Did you ever run away from home? How far did you get?",
        "What was your favorite outfit as a child?",
        "What was the most useless skill you learned as a kid?",
        "Would you rather have cheese for hair or maple syrup for sweat?",
        "Would you rather always have to skip everywhere or talk like a pirate?",
        "Would you rather fight one horse-sized duck or a hundred duck-sized horses?",
        "Would you rather only be able to whisper or only be able to yell?",
        "Would you rather always feel like you have a pebble in your shoe or a hair in your mouth?",
        "Would you rather swap lives with your pet for a week or your boss?",
        "Would you rather have a permanent unibrow or no eyebrows at all?",
        "Would you rather be famous for something terrible or forgotten for something great?",
        "Would you rather always have to wear a wet swimsuit or a heavy winter coat in summer?",
        "What is the biggest lie you've ever told a boss?",
        "If you could delete one app from my phone, what would it be?",
        "What is the most illegal thing you’ve ever done?",
        "Who is the last person you searched for on Instagram?",
        "What is your 'guilty pleasure' song that you’d never admit to liking?",
        "Have you ever ghosted someone we both know?",
        "What is the most 'cringe' thing you’ve done for a crush?",
        "If you were to be arrested tomorrow, what would I assume it was for?",
        "Who here would survive the longest in a zombie apocalypse?",
        "Who is the most likely to end up joining a cult?",
        "What is my go-to order at a coffee shop?",
        "What is my biggest pet peeve that I've never told you?",
        "If I were a brand, what would my slogan be?",
        "What was your first impression of me, honestly?",
        "Which of my personality traits is most likely to get me in trouble?",
        "What is the one thing I’m surprisingly bad at?",
        "What is my most used emoji?",
        "If we were in a heist movie, what role would I play?",
        "What is the one secret I've told you that you'll never tell anyone else?",
        "What is my favorite way to spend a rainy Sunday?",
        "Which of our friends is the 'mom/dad' of the group?",
        "Who is most likely to win a Darwin Award?",
        "If I could only eat one food for the rest of my life, what would it be?",
        "What is the most spontaneous thing I have ever done?",
        "If you had to describe me in three words to a stranger, which would you pick?",
        "What is one hobby you think I should take up?",
        "What is the best piece of advice I have ever given you?",
        "Who is most likely to go a week without showering?",
        "Would you rather live without internet for a month or without a shower for a week?",
        "What was the first music album you ever bought?",
        "If you could go back and tell your 13-year-old self one thing, what would it be?",
        "Which friend here has the best taste in music?",
        "What is the weirdest thing you did when you were home alone as a kid?",
        "Would you rather have a tail that wags when you're happy or ears that flop when you're sad?",
        "What is your 'useless talent'?",
        "If you had to change your name, what would you change it to?",
        "What was your favorite playground game?",
        "What is the most embarrassing thing you've worn in public?",
        "Who was your first celebrity crush?",
        "Would you rather have to narrate everything you do or have someone else narrate your life?",
        "What is the meanest thing you've ever said to a teacher?",
        "What is the most ridiculous thing you've ever bought while drunk?",
        "Who is most likely to become a billionaire?",
        "What is my favorite movie of all time?",
        "If you could spend a day as me, what is the first thing you'd do?",
        "What is the weirdest dream you've ever had about someone in this room?",
        "Who here is the most likely to get 'canceled'?",
        "What is the most expensive thing you've ever broken?",
        "Would you rather be able to speak to animals or speak every human language?",
        "If we were on a reality show, which one would it be?",
        "What was your favorite bedtime story?",
        "What is the most 'out of character' thing I've ever done?",
        "Who is most likely to end up in a high-speed police chase?",
        "What is one thing you hope people say about you at your funeral?",
        "Would you rather always have to hop like a bunny or crawl like a spider?",
        "What is the worst gift you have ever received?",
        "Who is most likely to lose their phone in the next 24 hours?",
        "What is the one thing you can't live without?",
        "Would you rather only eat spicy food or only eat cold food?",
        "What was your childhood nickname?",
        "Who here has the most 'main character' energy?",
        "What is the most adventurous thing you've ever eaten?",
        "If you could only use one social media platform, which would it be?",
        "Who is most likely to accidentally set their house on fire?",
        "What is the most awkward date you've ever been on?",
        "Would you rather have a job you love but pays poorly or a job you hate but pays millions?",
        "What was your favorite school subject?",
        "Who is most likely to spend all their money on a hobby?",
        "If you were a superhero, what would your weakness be?",
        "What is the best prank you've ever pulled?",
        "What is the most embarrassing thing your parents have done in front of your friends?",
        "Who is the most likely to win a reality TV competition?",
        "What is the most ridiculous rumor you've ever heard about yourself?",
        "Would you rather live in a world with no music or no movies?",
        "What is the first thing you notice about a person?",
        "If you could change one thing about your childhood, what would it be?",
        "Who is most likely to get a tattoo on a whim?",
        "What is the weirdest food combination you actually enjoy?",
        "What is the longest you've gone without sleeping?",
        "Would you rather have a time machine that only goes to the past or only to the future?",
        "What is the best dream you've ever had?",
        "Who is most likely to forget a close friend's birthday?",
        "If you could be any animal for a day, which would you be?",
        "What is the most important thing in a friendship to you?",
        "Would you rather always have to tell the truth or always have to lie?",
        "What was your favorite video game growing up?",
        "Who here is the best cook?",
        "What is the most embarrassing thing you've done in a job interview?",
        "If you could have dinner with any three people, dead or alive, who would they be?",
        "Who is most likely to marry a stranger in Vegas?",
        "What is the most daring thing on your bucket list?",
        "Would you rather have to wear your clothes inside out for a year or backwards?",
        "What was your first car?",
        "Who here is most likely to become a professional gamer?",
        "What is the one thing you'd save in a fire (after people and pets)?",
        "If you could witness any event in history, what would it be?",
        "What is the most trouble you've ever been in at school?",
        "Would you rather be able to fly or be invisible?",
        "Who here is the most likely to survive in the wilderness?",
        "What is your favorite family tradition?",
        "What is the most embarrassing thing you've said to a crush?",
        "Who is most likely to buy something just because it was an Instagram ad?",
        "If you could swap lives with anyone for a day, who would it be?",
        "What was your favorite childhood movie?",
        "Who here is the most likely to get a ghost to follow them home?",
        "What is the best vacation you've ever been on?",
        "Would you rather always have itchy skin or always have a blocked nose?",
        "What is the most common misconception about you?",
        "Who here is the biggest 'night owl'?",
        "If you could have any superpower, what would it be?",
        "What is the best advice your parents ever gave you?",
        "Who is most likely to win an Olympic medal?",
        "What was your first job?",
        "Would you rather live in a tiny house or a haunted mansion?",
        "What is the most spontaneous thing you've ever bought?",
        "Who here is the most competitive?",
        "If you could meet your future self, what one question would you ask?",
        "What is your favorite memory of us together?",
        "Who is most likely to accidentally text the person they are talking about?",
        "What is the best gift you have ever given someone?",
        "Would you rather always have to sing instead of speaking or dance instead of walking?",
        "What is the most unusual place you've ever slept?",
        "Who here is the most likely to become a monk or nun?",
        "If you could spend a day in any fictional world, where would it be?",
        "What is the most embarrassing thing that’s happened to you at a gym?",
        "Who is most likely to get stuck in an elevator?",
        "What was your favorite board game as a kid?",
        "Would you rather have a live-in chef or a live-in massage therapist?",
        "What is the most daring thing you've done for love?",
        "Who here is the most likely to have a secret identity?",
        "If you could only watch one TV show for the rest of your life, what would it be?",
        "What is the best compliment you've ever received?",
        "Who is most likely to win a Nobel Prize?",
        "What is the most unusual pet you've ever had?",
        "Would you rather always be 10 minutes late or 20 minutes early?",
        "What is the most courageous thing you've ever done?",
        "Who here is the most likely to write a best-selling book?",
        "If you could have any artist perform at your birthday, who would it be?",
        "What is the most interesting fact you know?",
        "Who is most likely to get lost in their own neighborhood?",
        "What is your favorite holiday and why?",
        "Would you rather have to wear clown shoes every day or a clown nose?",
        "What is the most rebellious thing you did as a teenager?",
        "Who here is the most likely to star in a romantic comedy?",
        "If you could learn any language fluently overnight, which would it be?",
        "What is the most embarrassing thing you've done at a party?",
        "Who is most likely to talk their way out of a ticket?",
        "What is the most beautiful place you've ever seen?",
        "Would you rather always have to use a megaphone to speak or never be able to speak again?",
        "What is the most proud you've ever been of yourself?",
        "Who here is the most likely to run for president?",
        "If you could have any animal as a pet (regardless of safety), what would it be?",
        "What is the most awkward thing you've ever said to a celebrity?",
        "Who is most likely to go to the moon?",
        "What was your favorite song to dance to as a kid?",
        "Would you rather have a permanent case of the hiccups or always feel like you have to sneeze?",
        "What is the most valuable thing you've ever found?",
        "Who here is the most likely to live to be 100?",
        "If you could master any musical instrument, which would it be?",
        "What is the most embarrassing thing you've done in front of a teacher?",
        "Who is most likely to discover a new species?",
        "What is the most exciting thing that’s happened to you this year?",
        "Would you rather live in space or under the ocean?",
        "What is your favorite way to de-stress?",
        "Who here is the most likely to own 20 cats?",
        "If you could only use three words for the rest of the day, what would they be?",
        "What is the most thoughtful thing someone has ever done for you?",
        "Who is most likely to become a world-famous chef?",
        "What is your favorite childhood smell?",
        "Would you rather always have to wear a tuxedo or always have to wear a swimsuit?",
        "What is the most interesting hobby you've ever tried?",
        "Who here is the most likely to win a game of poker?",
        "If you could have any career in the world, what would it be?",
        "What is the most embarrassing thing that’s happened to you on public transport?",
        "Who is most likely to travel the world in a van?",
        "What is the most important lesson life has taught you so far?",
        "Would you rather have a permanent 'kick me' sign on your back or 'I'm stupid' on your forehead?",
        "What is your favorite thing about yourself?",
        "Who here is most likely to start a successful business?",
        "What is the most unique thing about your family?"
    ],

    couples: [
        "What was your first impression of me that turned out to be wrong?",
        "What's a small thing I do that makes your whole day better?",
        "If we could go on any adventure right now, what would it be?",
        "What's something you've always wanted to tell me but haven't found the right moment?",
        "What's the silliest thing we've ever argued about?",
        "When did you know you had feelings for me?",
        "What's something about me that surprised you the most?",
        "What's your favorite memory of us together so far?",
        "If we could live anywhere in the world together, where would it be?",
        "What's one thing you'd love for us to learn or try together?",
        "What's a habit of mine you actually secretly find adorable?",
        "What song do you think of when you think of us?",
        "What's the most romantic thing someone could do for you?",
        "What's your idea of a perfect date night?",
        "What's something you love doing together that might surprise others?",
        "What's a childhood dream of yours you've never told me?",
        "What's the cheesiest thing you've ever done for love?",
        "If we were characters in a movie, what genre would it be?",
        "What's something I do that always makes you laugh?",
        "What's a tradition you'd love for us to start?",
        "What does home mean to you?",
        "What's one thing you wish we did more of?",
        "What's something you think we're really good at together?",
        "If you could relive one moment with me, what would it be?",
        "What's the thing you miss most when we're apart?",
        "What's the most thoughtful thing I've ever done for you?",
        "What's something on your bucket list that you'd want us to do together?",
        "What's your love language, and do you feel I speak it well?",
        "What's a quality of mine you hope to pick up someday?",
        "What's the weirdest inside joke we have?",
        "What do you think our greatest strength as a couple is?",
        "What's a challenge that brought us closer together?",
        "What makes you feel most loved and appreciated?",
        "If you could change one thing about how we met, what would it be?",
        "What's a dream vacation you've always wanted us to take?",
        "What's something we disagree on that you're okay with?",
        "What's a quality you admire in me that's completely different from yourself?",
        "What's a fear you'd feel comfortable sharing with me?",
        "What's the most spontaneous thing we've ever done together?",
        "What's something you think I'm secretly really good at?",
        "What's a goal we should set together this year?",
        "What makes you feel safe and at ease with me?",
        "What's the funniest situation we've been in as a couple?",
        "What's a love story you know that you find inspiring?",
        "What's your favorite thing we've built or created together?",
        "What's something you want us to be intentional about in our relationship?",
        "What's a little ritual we have that you hope we never lose?",
        "What's something you learned about relationships from us?",
        "If we had our own TV show, what would it be about?",
        "What's one compliment you've never told me but always meant to?",
        "What does the best version of our relationship look like in 5 years?",
        "What's a personal growth you've made since being with me?",
        "What's the most important value we share?",
        "What's your favorite non-romantic thing we do together?",
        "What's a difficult moment that made you love me more?",
        "What's a small act of kindness I do that you appreciate most?",
        "What would our ideal lazy Sunday look like?",
        "What's something you want to know about me that you've never asked?",
        "What's the most important thing you've taught me without realizing?",
        "What's a moment you were really proud of us as a couple?",
        "What's one thing you'd add to our relationship that we're missing?",
        "How do you think we're different from other couples?",
        "What's a quality of yours that you think complements mine?",
        "What's a healthy habit you'd like us to build together?",
        "What's something I do when I'm stressed that you've learned to understand?",
        "What would you say is our most memorable 'us' moment?",
        "How would you describe our relationship in three words?",
        "What's something that made you realize we work really well together?",
        "What's a silly rule you think every couple should follow?",
        "What's something you're really looking forward to experiencing with me?",
        "What do you think the secret to a happy relationship is?",
        "What's the first trip you'd take if money was no object?",
        "What's a question you've always wanted to ask me but felt shy about?",
        "What's a memory of us you hope we're still laughing about at 80?",
        "What makes our relationship feel like home to you?",
        "What role does humor play in our relationship?",
        "What's one thing you want our relationship to be known for?",
        "If we had a couple's motto, what would it be?",
        "What's something we've overcome that you're really proud of?",
        "What's one date idea you've been saving for the right moment?",
        "What's a way I've changed you for the better?",
        "What's the most meaningful gift you've ever received or given in a relationship?",
        "What do you love most about the way we communicate?",
        "What's a boundary you appreciate me respecting?",
        "What's the kindest thing I could do for you right now?",
        "What moment made you feel the most connected to me?",
        "What's something you want us to always keep sacred in our relationship?",
        "What's a lesson from your past that you've brought into our relationship?",
        "What's something you love that we both nerd out about?",
        "If we could have one superpower as a couple, what would it be?",
        "What's a meaningful conversation you hope we have more of?",
        "What do you find most beautiful about me — inside and out?",
        "What's a long-term dream of yours I fully support?",
        "What's a quality in me you hope our future selves still have?",
        "What would make this week extra special for you?",
        "What's a part of your daily life that's better because of me?",
        "What's an unexpected way I've surprised you since we got together?",
        "What's your favorite thing about being in love with me?",
        "What's the most important promise you've made to me?",
        "What is my go-to comfort food when I'm feeling down?",
        "Who was my first celebrity crush?",
        "What is the one chore I absolutely hate doing?",
        "What is my dream travel destination?",
        "If I could change my career tomorrow, what would I do?",
        "What is my favorite physical feature of yours?",
        "What is my biggest fear?",
        "What is the one thing that always makes me laugh?",
        "What was my favorite subject in school?",
        "What is my favorite memory of us?",
        "What is my 'ideal' way to spend a Saturday night?",
        "What is the first thing I do when I wake up?",
        "What was my first impression of you?",
        "When did you first realize you were in love with me?",
        "What was the most nervous you've ever been on a date with me?",
        "What is your favorite memory of our first month together?",
        "If we could relive one day of our relationship, which would it be?",
        "What was the first thing you noticed about me?",
        "What is the most romantic thing I've ever done for you?",
        "How would you describe our first kiss in three words?",
        "What song reminds you of our relationship?",
        "What is the best gift I have ever given you?",
        "Where do you see us living in five years?",
        "How many children do you want to have, realistically?",
        "What is one goal you want us to achieve together this year?",
        "If we won the lottery tomorrow, what is the first thing we would buy?",
        "What does our 'dream home' look like?",
        "What is one habit of mine you hope I never change?",
        "What is the one thing you are most excited to do with me in the future?",
        "Where do you want us to be when we retire?",
        "What is one thing you think we should try together that we haven't yet?",
        "What is one thing you admire most about our relationship?",
        "What is your definition of a 'perfect' partner?",
        "What is one thing you’ve learned about love since we started dating?",
        "What is the most important lesson you've learned from a past relationship?",
        "What is one thing you are currently struggling with that I can help with?",
        "What makes you feel the most secure in our relationship?",
        "How do you feel our communication has evolved since we met?",
        "What is one thing you wish we talked about more often?",
        "What is your favorite way to be comforted when you're stressed?",
        "What is the most 'attractive' thing I do without realizing it?",
        "If we were to roleplay, what characters would we be?",
        "What is your favorite place to be kissed?",
        "What is one thing I wear that you find irresistible?",
        "What is your favorite 'non-physical' trait of mine?",
        "If we were stranded on an island, what would you miss most about our 'bedroom' life?",
        "What is the most spontaneous romantic thing we've ever done?",
        "What is one 'naughty' thing on your bucket list?",
        "What is your favorite memory of us being 'flirty' in public?",
        "How would you describe my 'vibe' to a stranger?",
        "What is the most useful thing I've ever taught you?",
        "What is my favorite movie to watch on a loop?",
        "If I were an animal, which one would I be?",
        "What is the one thing that always gets me out of a bad mood?",
        "What is my favorite scent?",
        "Who is my 'best' friend (besides you)?",
        "What is my favorite childhood memory?",
        "What was the name of my first crush?",
        "What is my favorite holiday?",
        "If I could have any superpower, which would I choose?",
        "What is the first thing I noticed about you when we met?",
        "What was the most awkward moment of our first date?",
        "What is the funniest thing that’s happened to us as a couple?",
        "What is the most 'us' thing we do?",
        "What was the moment you knew I was 'the one'?",
        "What is the most adventurous thing we've done together?",
        "What is one place you want us to visit before we turn 50?",
        "What is a skill you want us to learn together?",
        "If we could move to any country tomorrow, where would we go?",
        "What is one thing you want to change about our current lifestyle?",
        "How do you want us to celebrate our 10th anniversary?",
        "What is one dream you have that you've been afraid to share?",
        "What is the biggest challenge you think we will face in the next year?",
        "What is one thing I do that makes you feel most loved?",
        "What is the best piece of relationship advice you've ever received?",
        "What is your biggest 'unpopular opinion' about love?",
        "What is one thing you wish I knew about your day-to-day life?",
        "What is the most important value you want our relationship to stand for?",
        "What is one thing you are most proud of in our relationship?",
        "How do you handle 'alone time' within our relationship?",
        "What is one thing you find most challenging about being in a couple?",
        "What is your favorite way to spend a 'date night' at home?",
        "If you could describe our love story as a movie genre, what would it be?",
        "What is the most 'flirty' text I've ever sent you?",
        "What is your favorite way for me to show affection in public?",
        "What is the first thing you want to do after a long day apart?",
        "What is one thing you find 'sexy' that most people wouldn't?",
        "What is your favorite memory of us at a party?",
        "If we could go on a 'blind date' again, what would you wear?",
        "What is the most attractive thing about my personality?",
        "What is my favorite pizza topping?",
        "What is my favorite book?",
        "If I could live in any era of history, which would I choose?",
        "What is my biggest 'pet peeve'?",
        "What is the one thing I'm most proud of?",
        "What is my favorite color?",
        "What is my dream car?",
        "If I were a dessert, what would I be?",
        "What is the first thing I would do if I won a million dollars?",
        "What is my favorite way to spend a rainy day?",
        "What is the most romantic place we've ever visited?",
        "What was the first meal I ever cooked for you?",
        "What was the first thing your parents said about me?",
        "What is the most 'epic' date we've ever had?",
        "What is the first gift you ever gave me?",
        "What was the most 'surprising' thing you learned about me in the first month?",
        "What is our 'song'?",
        "What is one thing you hope we never stop doing as a couple?",
        "What is one thing you want to accomplish as a couple in the next 5 years?",
        "If we could retire today, where would we live?",
        "What is one thing you want us to save up for?",
        "What is one adventure you're dying to go on with me?",
        "How do you see our lives changing in the next decade?",
        "What is one 'tradition' you want to start with me?",
        "What is the most important thing for us to maintain as we grow older?",
        "What is one thing you find most difficult to talk about with me?",
        "What is your favorite way to resolve a disagreement?",
        "What is one thing I've done that truly touched your heart?",
        "How do you feel when we are apart for a long time?",
        "What is your 'love language'?",
        "What is one thing you wish I would do more often?",
        "How do you know when I'm stressed without me saying anything?",
        "What is the most important quality in a long-term partner?",
        "What is one thing you find most beautiful about our life together?",
        "What is the most 'playful' thing we do together?",
        "What is your favorite memory of us on a vacation?",
        "If you could pick one 'theme' for our next date, what would it be?",
        "What is the most 'romantic' movie you've ever seen?",
        "What is your favorite way to 'reconnect' after a busy week?",
        "What is one thing I do that always makes you blush?",
        "What is the most 'attractive' thing I've ever worn?",
        "If we were to write a book together, what would it be about?",
        "What is my favorite type of music?",
        "What is my favorite season?",
        "If I could meet any person, living or dead, who would it be?",
        "What is my 'guilty pleasure'?",
        "What is the most important thing I look for in a friend?",
        "What is my favorite flower?",
        "If I could have any job in the world, what would it be?",
        "What is my favorite way to relax?",
        "What is my biggest 'pet peeve' in the kitchen?",
        "What is my favorite way to spend a morning?",
        "What was the first thing you told your best friend about me?",
        "What was the most 'memorable' moment of our first year?",
        "What is the most 'thoughtful' thing I've done for you?",
        "What was the first time we said 'I love you'?",
        "What is the most 'funny' misunderstanding we've ever had?",
        "What is one 'hobby' you want us to pick up together?",
        "What is the one thing you are most looking forward to this summer?",
        "What is one 'bucket list' item you want us to check off next year?",
        "Where do you see us in 20 years?",
        "What is one 'legacy' you want us to leave behind?",
        "What is the most important thing for us to achieve together?",
        "What is one 'challenge' you're proud we've overcome?",
        "What is the best way I can support your dreams?",
        "What is one thing you've learned about yourself since being with me?",
        "What is your favorite thing about our 'daily routine'?",
        "What is the most 'meaningful' gift you've ever received from me?",
        "What is your favorite way for us to spend time with friends?",
        "What is one thing you're most grateful for in our relationship?",
        "What is your favorite way for us to 'flirt'?",
        "What is the most 'spontaneous' date we've ever been on?",
        "What is one thing you find 'irresistible' about me?",
        "What is your favorite way to 'unwind' together?",
        "What is the most 'adventurous' date you want us to go on?",
        "What is one thing you love about our 'home'?",
        "What is the most 'romantic' thing we could do this weekend?",
        "What is my favorite ice cream flavor?",
        "What is my favorite TV show?",
        "If I could change one thing about my life, what would it be?",
        "What is my biggest 'pet peeve' when driving?",
        "What is my favorite way to receive affection?",
        "What is my favorite 'snack'?",
        "If I were a fictional character, who would I be?",
        "What is my favorite thing to do on a Friday night?",
        "What is my favorite memory of us at a concert?",
        "What is the most 'important' thing I've ever achieved?",
        "What was the most 'surprising' thing about our first date?",
        "What was the first 'fight' we ever had about?",
        "What was the first 'vacation' we took together?",
        "What is the most 'meaningful' conversation we've ever had?",
        "What was the most 'excited' you've ever been to see me?",
        "What is one 'goal' you have for our relationship in the next 3 years?",
        "What is one 'place' you want us to live before we're 40?",
        "What is one 'skill' you think we'd be great at learning together?",
        "What is one 'dream' you have for our future family?",
        "What is the most 'important' thing for us to remember as a couple?",
        "What is the best way for us to 'grow' together?",
        "What is one 'thing' you want to do more of with me?",
        "What is the most 'rewarding' thing about being with me?",
        "What is your favorite way to 'celebrate' our achievements?",
        "What is one 'lesson' you've learned from our relationship?",
        "What is your favorite way for us to 'connect' after a long day?",
        "What is the most 'exciting' thing about our future?",
        "What is one 'thing' you love about my personality?",
        "What is the most 'fun' thing we've ever done together?",
        "What is your favorite way to 'spend' a lazy afternoon together?",
        "What is one 'thing' you're looking forward to doing with me this winter?"
    ],

    married: [
        "What's something about married life that genuinely surprised you?",
        "What's a challenge we faced in our first year that made us stronger?",
        "What's the funniest miscommunication we've ever had?",
        "What's something about me that you appreciate more every year?",
        "What's a tradition we've built that you never want to stop?",
        "What's your favorite thing about coming home to me?",
        "What's something we've learned to do better as a team over the years?",
        "What's a promise you made on our wedding day that still means a lot?",
        "What's the most ridiculous fight we've ever had?",
        "What's something we've built together that you're most proud of?",
        "What's one habit of mine you've grown to love over time?",
        "What's a chapter of our story you'd want to re-read?",
        "How have I changed for the better since we got married?",
        "What's something you wish we'd figured out sooner in our marriage?",
        "What's a moment that reminded you why you chose me?",
        "What's a value that's become more important to both of us over time?",
        "What's the best piece of marriage advice someone gave you?",
        "What's something about our life together you'd never trade?",
        "What's a hobby or activity you'd love for us to pick up together?",
        "What's your favorite memory from our early years of marriage?",
        "How do you think we've grown as individuals because of each other?",
        "What's the hardest thing we've been through that brought us closer?",
        "What's something we used to do at the start that you miss?",
        "What's a long-term goal we've achieved together that you're most proud of?",
        "What's something about our partnership that you think is unique?",
        "What's the kindest thing I've ever done for you during a hard time?",
        "What's a way our love has surprised you over the years?",
        "What's one thing about our marriage you'd put in a time capsule?",
        "What's a lesson you learned about yourself through our marriage?",
        "What's a part of our daily routine that feels sacred to you?",
        "What's something silly we do that only makes sense to us?",
        "What do you love most about how we parent or handle responsibilities together?",
        "What's something you're still learning about me after all these years?",
        "What's a dream we've shared that we still haven't fulfilled?",
        "What's one way you'd like us to invest more time in each other this year?",
        "What's a story about us you'd love to tell your grandchildren one day?",
        "What's the most meaningful anniversary you've shared?",
        "What's something I do for you that no one else would think to do?",
        "What makes you feel most cherished by me?",
        "What's a moment in our marriage when you felt pure joy?",
        "What's one area of our life you feel we're thriving in?",
        "What's something you want us to prioritize in the next chapter of our lives?",
        "What's a little love language moment that only we would notice?",
        "What's the most creative date or surprise we've ever done for each other?",
        "What's a hard truth you've had to share with me, and how did it help us?",
        "What role does forgiveness play in our marriage?",
        "What's something that still gives you butterflies when you think about us?",
        "What's a new adventure you'd love for us to have?",
        "What would you say is the foundation that holds our marriage together?",
        "What's a change in our life you think brought us closer?",
        "What's something we've laughed about so hard it still makes you smile?",
        "What's a fear you've been able to face because I was beside you?",
        "What's one small but meaningful thing you do for each other every day?",
        "How has your definition of love changed since we got married?",
        "What's a quality in me that you still find irresistible?",
        "What's a challenge we're currently navigating that you're proud of how we're handling?",
        "What's your vision for us five years from now?",
        "What's a way I show love that doesn't need any words?",
        "What's the most romantic gesture you've ever made without even trying?",
        "What's something you know about me now that you wish you'd known earlier?",
        "What's a piece of wisdom you'd share with a newly married couple?",
        "What season of our marriage has been your favorite so far?",
        "What's a sacrifice you've made for us that you're at peace with?",
        "What's a way we've adapted together that you're proud of?",
        "What's one thing you'd say to me at a vow renewal ceremony?",
        "What's a role in our marriage that you've grown into and love?",
        "What's something we've built financially, emotionally, or creatively that matters to you?",
        "What does a perfect slow morning together look like to you?",
        "What's something I've taught you without meaning to?",
        "What's a dream project or goal you want us to tackle next?",
        "What's an argument that ended up helping us understand each other better?",
        "What's a strength in our marriage you never want to take for granted?",
        "What's a love note you've never written but always meant to?",
        "What's something in our home life that makes you feel most at peace?",
        "What's a milestone in our marriage that felt like a turning point?",
        "What do you think is the most underrated part of our relationship?",
        "What's a spontaneous thing I did that you still talk about?",
        "What's something that's become easier between us over the years?",
        "What's your favorite story to tell people about us?",
        "What's a ritual we have that shows we still choose each other every day?",
        "What's a way I've shown up for you that changed everything?",
        "What's a tough season of life you're glad we went through together?",
        "What's one small thing you'd like more of from me?",
        "What's the most honest conversation we've ever had?",
        "What's something about growing old together that you look forward to?",
        "What's a value we've instilled in our home that makes you proud?",
        "What's a funny quirk of mine that you've completely given up trying to change?",
        "What's a way our relationship has gotten better with time, like a good wine?",
        "What's a moment you realized this marriage was the best decision you ever made?",
        "What's a gift we've given each other that wasn't a physical thing?",
        "What's a song that tells the story of where we are right now?",
        "What does your 20-year-ago self think about who you married?",
        "What's a reason you're glad we didn't give up?",
        "What's something you love that we still discover about each other?",
        "What's your favorite way I make you feel understood?",
        "What's one thing about married life you'd never change?",
        "What do you want our love story to be remembered for?",
        "What is the most surprising thing you learned about me after we got married?",
        "Who is actually the more organized one in this relationship?",
        "What was our most ridiculous argument about household chores?",
        "If we had to redo our wedding today, what one thing would you change?",
        "Which of our in-laws is actually your favorite?",
        "What is the 'unspoken rule' in our house that everyone follows?",
        "Who is more likely to spend money on something we don't need?",
        "What is the one thing about my daily routine that drives you crazy?",
        "What was your favorite moment from our wedding day?",
        "What is the biggest difference between us now and when we were dating?",
        "How has our idea of a 'perfect date' changed since we got married?",
        "What is one thing you miss about our 'pre-marriage' life?",
        "What was the most 'adult' thing we've had to do together so far?",
        "How did you feel on our first morning as a married couple?",
        "What is the most 'married couple' thing we do now?",
        "What was the first major purchase we made together?",
        "What is the best way to bring up a difficult topic without starting a fight?",
        "What is my 'tell' when I'm actually annoyed but saying I'm fine?",
        "How do we balance our individual goals with our goals as a couple?",
        "What was the most helpful advice someone gave us before we got married?",
        "What is one thing we've gotten better at communicating over the years?",
        "How do we make sure both of our voices are heard in big decisions?",
        "What is the one thing you find most 'attractive' about my maturity?",
        "What is our favorite way to 'recharge' our connection?",
        "How do we keep the 'spark' alive during busy or stressful weeks?",
        "What is one thing I do that makes you feel most loved and appreciated?",
        "What was the most 'romantic' thing we've done since the wedding?",
        "What is the most important thing we've built together so far?",
        "Where do you see us living when we're 70 years old?",
        "What is one 'big dream' we haven't achieved yet but want to?",
        "How do you want our relationship to look in 20 years?",
        "What is the one thing you're most excited for in our future together?",
        "What is our plan for our 'golden years'?",
        "What is one legacy you want our marriage to leave behind?",
        "What is the most 'important' goal we're currently working towards?",
        "What is the one 'luxury' you want us to eventually afford together?",
        "What is the most 'useful' thing you've learned from my parents?",
        "Who is the 'bad cop' when it comes to following our budget?",
        "What is the one thing you'd never want to change about our home?",
        "What was the funniest 'newlywed' mistake we ever made?",
        "What is the most 'boring' thing we do that you actually enjoy?",
        "Who is more likely to forget to pay a bill?",
        "What is the one 'habit' of mine you've finally accepted?",
        "What is the biggest compromise we've had to make so far?",
        "What is one thing you love about our 'marriage dynamic'?",
        "How has your perspective on 'love' changed since our wedding day?",
        "What was the most 'unexpected' challenge we faced in our first year?",
        "What is one thing we did as a dating couple that we should do again?",
        "How has our 'social life' changed since we got married?",
        "What is the most 'important' lesson we've learned as a team?",
        "What was the first 'home' we lived in like?",
        "What is the most 'sentimental' item in our house?",
        "How do you feel about our 'division of labor' at home?",
        "What is the best way I can show you I'm on your side during a conflict?",
        "How do we handle it when our families have different expectations of us?",
        "What is one 'tradition' we've created that you want to keep forever?",
        "What is the most 'meaningful' apology we've ever shared?",
        "How do we make sure we're still 'dating' each other?",
        "What is the most 'romantic' surprise you've ever given me?",
        "What is one thing you find 'sexy' about our shared responsibilities?",
        "What is your favorite 'physical' way to show affection every day?",
        "How do we make time for 'us' when life gets in the way?",
        "What is one 'adventure' you want us to take in the next 2 years?",
        "What is the most 'important' value we want our home to have?",
        "What is one 'skill' you want us to master together in the future?",
        "How do you see our 'roles' in the marriage evolving over time?",
        "What is the one 'place' you want us to travel to for our 25th anniversary?",
        "What is the most 'rewarding' thing about being your spouse?",
        "What is one 'financial' goal you're proud we've met?",
        "What is the most 'helpful' thing I do for you on a daily basis?",
        "Who is more likely to start a 'home improvement' project and not finish it?",
        "What is the one thing in our house that always reminds you of me?",
        "What is the most 'ridiculous' thing we've ever bought for our home?",
        "What was the most 'stressful' part of planning our wedding in hindsight?",
        "What is the most 'significant' way we've grown together?",
        "What is the one thing you're most grateful for in our 'married life'?",
        "How has our 'communication style' changed since the beginning?",
        "What is the most 'important' conversation we've had about our future?",
        "What is one thing you've learned about 'patience' through our marriage?",
        "What is the best way for us to 'de-escalate' a heated argument?",
        "How do we handle 'disappointments' as a couple?",
        "What is the most 'valuable' thing we've learned about each other?",
        "What is one 'hobby' we've started together since getting married?",
        "What is your favorite 'tradition' we have with our families?",
        "What is the most 'thoughtful' thing I've done for you lately?",
        "What is the most 'intimate' moment we've shared that didn't involve sex?",
        "How do we make sure our 'partnership' always comes first?",
        "What is the most 'exciting' project we have planned for our home?",
        "What is one 'thing' you want to do more of as a couple?",
        "What is the most 'rewarding' part of our shared life?",
        "How do you want us to 'celebrate' our next big milestone?",
        "What is the most 'important' thing for us to teach the next generation?",
        "What is one 'dream' you have for our retirement together?",
        "What is the most 'meaningful' way we spend our time together?",
        "Who is the 'spender' and who is the 'saver' in the marriage?",
        "What is the most 'surprising' thing about living together?",
        "What is the one thing we 'fight' about that is actually funny?",
        "What is the most 'important' decision we've made as a couple?",
        "What was the most 'romantic' date we've had since being married?",
        "What is one thing you've learned about 'commitment' from our marriage?",
        "How do we stay 'connected' when we're both exhausted?",
        "What is the most 'creative' thing we've done together?",
        "What is the most 'meaningful' gift we've ever given each other?",
        "How do we handle 'stress' differently now than we did before?",
        "What is the most 'important' thing for us to maintain in our marriage?",
        "What is one 'adventure' you're dying to go on with me?",
        "How do you see our 'lifestyle' changing in the next 5 years?",
        "What is the most 'valuable' lesson we've learned about money?",
        "What is the most 'rewarding' thing about our partnership?",
        "What is one 'tradition' you want to start with our future family?",
        "What is the most 'important' quality in a long-term marriage?",
        "How do we make sure we're always 'growing' as individuals?",
        "What is the most 'beautiful' thing about our life together?",
        "What is one 'thing' you love about our daily routine?",
        "What is the most 'important' piece of advice we'd give to newlyweds?",
        "What is the most 'fun' thing we've ever done as a married couple?",
        "What is your favorite way to 'celebrate' our anniversary?",
        "What is the most 'meaningful' achievement we've shared?",
        "What is one 'thing' you're most looking forward to in our future?",
        "Who is the first person to apologize after an argument?",
        "What is the most 'useful' gadget we've bought for our kitchen?",
        "What is the one 'habit' of mine you've actually started doing?",
        "What is the most 'surprising' thing about being a 'spouse'?",
        "What was the most 'memorable' trip we've taken since being married?",
        "What is the most 'important' thing we've learned about each other's families?",
        "How do we handle 'differences' in our parenting/future parenting styles?",
        "What is the most 'romantic' place we've ever stayed together?",
        "What is the most 'important' thing for us to prioritize in our budget?",
        "What is the most 'valuable' thing we've learned about communication?",
        "What is one 'dream' you have for our home in the next 10 years?",
        "What is the most 'rewarding' thing about building a life with me?",
        "What is the most 'meaningful' way we support each other's careers?",
        "How do we make sure our 'home' is always a sanctuary?",
        "What is the most 'exciting' thing about our shared future?",
        "What is one 'thing' you love about the way we handle conflict?",
        "What is the most 'fun' we've had with our friends since getting married?",
        "What is your favorite way to 'relax' together after a long week?",
        "What is the most 'important' thing we've learned about love?",
        "What is one 'adventure' you want us to take for our 10th anniversary?",
        "What is the most 'rewarding' part of being a team?",
        "How do you want us to 'grow' together in the next decade?",
        "What is the most 'beautiful' memory we have of our home?",
        "What is one 'thing' you're looking forward to doing with me this year?",
        "Who is the 'cook' and who is the 'cleaner' usually?",
        "What is the most 'surprising' thing about being 'married'?",
        "What was the first 'big' decision we made as a married couple?",
        "What is the most 'meaningful' conversation we've had since the wedding?",
        "What is the most 'important' thing we've learned about 'partnership'?",
        "What is the most 'romantic' thing we've done in our own home?",
        "How do we stay 'excited' about our future together?",
        "What is the most 'valuable' thing we've learned about ourselves?",
        "What is the most 'important' thing for us to remember every day?",
        "What is one 'dream' you have for our 'golden years' together?",
        "What is the most 'rewarding' part of our relationship so far?",
        "What is the most 'meaningful' way we celebrate our love?",
        "How do we make sure we're always 'on the same page'?",
        "What is the most 'exciting' thing we're going to do together?",
        "What is one 'thing' you love about our shared life?",
        "What is the most 'fun' thing we've ever done as a team?",
        "What is your favorite way to 'spend' time together?",
        "What is the most 'important' thing we've built together?",
        "What is one 'thing' you're most grateful for today?",
        "What is the most 'beautiful' thing about our partnership?",
        "What is one 'thing' you're looking forward to most this month?"
    ]
};

const TH = {
    friends: { icon: '🎉', sub: 'Swipe to spark a conversation ✨', si: '🎈', sl: 'FRIENDS', orn: '★', wm: '★', chip: '👯 Friends', fl: '#ffe066' },
    couples: { icon: '💕', sub: 'Swipe to get closer 🌹', si: '🌹', sl: 'COUPLES', orn: '♥', wm: '♥', chip: '💑 Couples', fl: '#c94077' },
    married: { icon: '✨', sub: 'Swipe to go deeper 💍', si: '💍', sl: 'MARRIED', orn: '◆', wm: '◆', chip: '💍 Married', fl: '#c9a84c' }
};

// ── STATE ──
let cat = 'friends';
let pool = { friends: [], couples: [], married: [] };
let hist = { friends: [], couples: [], married: [] };
let ptr = { friends: -1, couples: -1, married: -1 };
let busy = false;

function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
}

function initPool(c) {
    pool[c] = [...Array(Q[c].length).keys()];
    shuffle(pool[c]);
}

function resetCat(c) {
    initPool(c);
    hist[c] = [];
    ptr[c] = -1;
}
['friends', 'couples', 'married'].forEach(resetCat);

// ── TOAST ──
let toastT;

function showToast(m) {
    const e = document.getElementById('toast');
    e.textContent = m;
    e.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => e.classList.remove('show'), 2400);
}

// ── THEME ──
function applyTheme(c, anim) {
    const t = TH[c];
    document.documentElement.setAttribute('data-theme', c);
    document.getElementById('hicon').textContent = t.icon;
    document.getElementById('hsub').textContent = t.sub;
    document.getElementById('sico').textContent = t.si;
    document.getElementById('slbl').textContent = t.sl;
    const orn = t.orn;
    ['o1', 'o2', 'o3', 'o4', 'c1', 'c2', 'c3', 'c4', 'pco1', 'pco2', 'pco3', 'pco4'].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = orn; });
    document.getElementById('currIn').setAttribute('data-wm', t.wm);
    document.getElementById('peekIn').setAttribute('data-wm', t.wm);
    document.getElementById('cchip').textContent = t.chip;
    document.getElementById('pchip').textContent = t.chip;
    if (anim) {
        const fl = document.getElementById('flash');
        fl.style.background = t.fl;
        fl.classList.add('on');
        setTimeout(() => fl.classList.remove('on'), 320);
    }
}

// ── PROGRESS ──
function updateProgress() {
    const total = Q[cat].length,
        used = hist[cat].length;
    document.getElementById('badge').textContent = used + ' / ' + total;
    document.getElementById('barFill').style.width = ((used / total) * 100) + '%';
}

// ── RENDER ──
function render() {
    const p = ptr[cat];
    const deck = document.getElementById('deck');
    const sf = document.getElementById('startFace');
    const cf = document.getElementById('currFace');
    const peekWrap = document.getElementById('peekWrap');
    const currWrap = document.getElementById('currWrap');

    // Reset transforms cleanly (no transition so it's instant)
    currWrap.style.transition = 'none';
    currWrap.style.transform = 'translateX(-50%)';
    currWrap.style.opacity = '1';
    peekWrap.style.transition = 'none';
    peekWrap.style.transform = 'translateX(-74%)';
    peekWrap.style.opacity = '0.5';

    if (p === -1) {
        sf.style.display = '';
        cf.style.display = 'none';
        deck.classList.add('no-prev');
    } else {
        sf.style.display = 'none';
        cf.style.display = '';
        const e = hist[cat][p];
        document.getElementById('cnum').textContent = 'Question #' + e.num;
        document.getElementById('ctxt').textContent = Q[cat][e.qIdx];
        if (p > 0) {
            deck.classList.remove('no-prev');
            const prev = hist[cat][p - 1];
            document.getElementById('pnum').textContent = 'Question #' + prev.num;
            document.getElementById('ptxt').textContent = Q[cat][prev.qIdx];
        } else {
            deck.classList.add('no-prev');
        }
    }
    updateProgress();
}

// ── NEXT ──
function goNext() {
    if (busy) return;
    // Already have a future card in history? Just advance
    if (ptr[cat] < hist[cat].length - 1) {
        ptr[cat]++;
        render();
        return;
    }
    // Need a new question
    if (pool[cat].length === 0) {
        initPool(cat);
        showToast('🎉 All done! Starting over...');
    }
    const qIdx = pool[cat].pop();
    const num = hist[cat].length + 1;
    hist[cat].push({ qIdx, num });
    ptr[cat] = hist[cat].length - 1;
    render();
}

// ── PREV ──
function goPrev() {
    if (busy || ptr[cat] < 0) return;
    ptr[cat]--;
    render();
}

// ── SWIPE ──
(function() {
    const cw = document.getElementById('currWrap');
    const pw = document.getElementById('peekWrap');
    const THRESH = 55;
    let sx = 0,
        sy = 0,
        dx = 0,
        active = false,
        axis = null;

    function start(x, y) {
        if (busy) return;
        sx = x;
        sy = y;
        dx = 0;
        active = true;
        axis = null;
        cw.style.transition = 'none';
        pw.style.transition = 'none';
    }

    function move(x, y) {
        if (!active || busy) return;
        const rdx = x - sx,
            rdy = y - sy;
        if (!axis) {
            if (Math.abs(rdx) > 7 || Math.abs(rdy) > 7)
                axis = Math.abs(rdx) >= Math.abs(rdy) ? 'h' : 'v';
        }
        if (axis !== 'h') return;
        dx = rdx;
        const hasPrev = ptr[cat] >= 0;
        // right swipe resistance if no prev
        if (dx > 0 && !hasPrev) { dx = dx * 0.15; }
        // move current
        cw.style.transform = 'translateX(calc(-50% + ' + dx + 'px))';
        cw.style.opacity = String(Math.max(0.35, 1 - Math.abs(dx) / 280));
        // slide peek card in when swiping right
        if (dx > 0 && hasPrev) {
            const ratio = Math.min(1, dx / 200);
            pw.style.transform = 'translateX(' + ((-74) + 74 * ratio) + '%)';
            pw.style.opacity = String(0.5 + 0.5 * ratio);
        }
    }

    function end() {
        if (!active) return;
        active = false;
        if (axis !== 'h') {
            axis = null;
            dx = 0;
            render();
            return;
        }
        const hasPrev = ptr[cat] >= 0;
        cw.style.transition = 'transform 0.25s ease,opacity 0.25s ease';
        pw.style.transition = 'transform 0.25s ease,opacity 0.25s ease';
        if (dx < -THRESH) {
            // swipe left → next
            cw.style.transform = 'translateX(calc(-50% - 105%))';
            cw.style.opacity = '0';
            busy = true;
            setTimeout(() => {
                busy = false;
                goNext();
            }, 240);
        } else if (dx > THRESH && hasPrev) {
            // swipe right → prev
            cw.style.transform = 'translateX(calc(-50% + 105%))';
            cw.style.opacity = '0';
            busy = true;
            setTimeout(() => {
                busy = false;
                goPrev();
            }, 240);
        } else {
            // snap back
            render();
        }
        axis = null;
        dx = 0;
    }
    // touch
    cw.addEventListener('touchstart', e => {
        const t = e.touches[0];
        start(t.clientX, t.clientY);
    }, { passive: true });
    cw.addEventListener('touchmove', e => {
        const t = e.touches[0];
        move(t.clientX, t.clientY);
        if (axis === 'h') e.preventDefault();
    }, { passive: false });
    cw.addEventListener('touchend', end);
    cw.addEventListener('touchcancel', end);
    // mouse
    cw.addEventListener('mousedown', e => { start(e.clientX, e.clientY); });
    window.addEventListener('mousemove', e => { if (active) move(e.clientX, e.clientY); });
    window.addEventListener('mouseup', end);
})();

// ── TABS ──
document.getElementById('tabs').addEventListener('click', e => {
    const btn = e.target.closest('.tab-btn');
    if (!btn || btn.classList.contains('active') || busy) return;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    cat = btn.dataset.cat;
    applyTheme(cat, true);
    render();
});

// ── RESET ──
document.getElementById('rstBtn').addEventListener('click', () => {
    if (busy) return;
    resetCat(cat);
    applyTheme(cat, false);
    render();
    showToast('✨ Questions reset!');
});

// ── INIT ──
applyTheme('friends', false);
render();