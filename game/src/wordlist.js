// wordlist.js — the words LEXICON HEIST accepts.
//
// A hand-picked base list of common English words (4–9 letters), expanded at
// load time with regular word forms (plurals, -ed, -ing) so the dictionary
// covers several thousand everyday words while this file stays readable.
// buildDictionary() returns the Set the game checks guesses against;
// isDictionaryWord(word) is the one question the rest of the game asks.

const BASE_WORDS_A = `
time year people way day man thing woman life child world school state family
student group country problem hand part place case week company system program
question work number night point home water room mother area money story fact
month right study book eye job word issue side kind head house service friend
father power hour game line member law city name team minute idea kid body back
parent face level office door health person art war history party result change
morning reason research girl boy moment air teacher force education love human
road music paper space ground event offer price letter note answer phone sound
table color voice sea tree wind song rain fire rock star moon sun sky cloud
snow leaf flower garden river ocean beach island bridge street town village
farm field forest mountain valley desert lake stream stone wood glass metal
gold silver iron steel copper diamond ruby pearl crystal treasure vault secret
ticket pocket wallet purse coin cash jewel crown king queen prince guard thief
bandit pirate captain soldier hunter farmer baker doctor nurse artist singer
writer actor dancer lawyer judge police enemy stranger guest host visitor
neighbor sister brother uncle aunt cousin baby adult crowd tribe animal horse
dog cat bird fish lion tiger bear wolf fox deer rabbit mouse snake frog duck
chicken sheep goat pig cow elephant monkey zebra giraffe turtle shark whale
eagle owl butterfly bee ant spider worm snail crab shrimp octopus penguin
apple banana orange grape lemon peach pear melon berry cherry mango pineapple
bread cake cheese butter milk cream sugar salt pepper honey coffee tea juice
rice pasta pizza soup salad sandwich cookie candy chocolate breakfast dinner
lunch supper kitchen chair bed lamp window mirror clock watch pencil bag box
key wall floor roof stairs fence gate shirt dress coat hat shoe sock glove
scarf jacket skirt pants jeans boot ring necklace bracelet summer winter
spring autumn season weather thunder lightning storm rainbow sunshine moonlight
starlight shadow darkness evening midnight noon monday tuesday wednesday
thursday friday saturday sunday weekend holiday birthday wedding picnic
concert movie theater museum library market college hospital station airport
harbor tunnel castle temple church palace cottage cabin tent tower lighthouse
windmill bakery
`;

const BASE_WORDS_B = `
able about above across act action actor actress actual add afraid after again
age agent agree ahead alarm album alive allow almost alone aloud alpha already
also alter always amazing amount ancient anger angle angry announce another
answer anxious apart apply arch argue arise armed armor army around arrive
arrow ashamed ask asleep aspect assess asset assist assume attach attack attempt
attend attract author avenue awake award aware awful awkward badge baggage
balance ball band bank bare bargain barn barrel base basic basin basket bath
battle bay beam bear beat beauty become beef before begin behave behind believe
bell belong below belt bench bend benefit beside best betray better between
beyond bicycle bid big bill birth bit bite bitter blade blame blank blast
bleed bless blind block blood blow blue board boat boil bold bolt bomb bond
bone boost border born borrow boss bother bottle bottom bounce bound bowl brain
branch brave break breath breeze brick bride brief bright bring broad broken
brook broom brown brush bubble bucket budget build bullet bunch burden burn
burst bury bus bush busy button buyer cabin cable cage calm camera camp canal
candle cannon canvas canyon capture carbon card care cargo carpet carry cart
carve case casual catch cattle cause cave cease ceiling celebrate cell cent
center century cereal certain chain chair chalk champion chance channel chaos
chapter charge charm chart chase cheap check cheese chef chemical chest chicken
chief chip choice choose circle circus citizen civil claim class clean clear
clerk clever click client cliff climb clock close cloth club clue coach coast
code coin cold collapse collect column combat come comfort comic command comment
common compare compete complete compose computer concert conduct confirm confuse
congress connect consent consider consist constant consult contact contain
content contest context control cook cool copy cord core corn correct cost
cotton couch count county couple course cover crack craft crash crazy credit
creek crew crime crisis critic crop cross crucial cruel cruise crush cry
culture cup cure curious current curtain curve custom cycle daily damage dance
danger dare dark data date daughter dawn dead deal dear death debate debt decade
decide declare decorate decrease deep defeat defend define delay deliver demand
dense depart depend deposit depth deputy derive describe design desk destroy
detail detect develop device devote diagram dial diary dice dictionary die diet
differ digest direct dirt dirty discover discuss disease dish dismiss display
distance distinct ditch dive divide document doll domain donate dose double
doubt dove down dozen draft dragon drain drama draw dream drift drill drink
drive drop drum dry dull dump dune during dust duty dwarf dwell dynamic eager
early earn earth ease east easy eat echo edge edit educate effort egg either
elbow elder elect element elite else embark emerge emit empire employ empty
enable encounter end enemy energy engage engine english enhance enjoy enough
ensure enter entire entry envelope episode equal equip era error escape essay
estate estimate ethics evening every exact exam example exceed exchange excite
excuse execute exercise exhibit exile exist exit expand expect expense expert
explain explode explore export expose express extend extra fabric factor fade
fail faint faith fall false fame famous fancy fashion fat fate fault favor fear
feather feature february federal fee feed feel fellow female fence festival
fetch fever few fiber fiction field fierce figure file fill film final finance
find fine finger finish firm first fiscal fish fit fix flag flame flash flat
flavor flee fleet flesh flight float flock flood flour flow fluent fly focus
fog foil fold folk follow fond food fool foot forbid force forget forgive fork
form formal former fortune forward foster found fountain fraction frame free
freeze frequent fresh friction fright front frost fruit fuel full fun fund
funny fur furniture further future gadget gain galaxy gallery gap garage garlic
garment gather gauge gaze gear gem gender general genius gentle genuine gesture
ghost giant gift giggle ginger give glad glance glare glide glimpse globe
glory glow glue goat goddess golf good gorilla govern grab grace grade grain
grand grant graph grasp grass grateful grave gravity gray great green greet
grid grief grin grip grocery ground grow guess guide guilt guitar gun habit
habitat hair half hall handle hang happen happy hard harm harvest hat hate have
hazard heal hear heart heat heavy heel height helicopter helmet help hence herb
herd hero hidden high highway hill hint hip hire hit hobby hockey hold hole
hollow honor hook hope horizon horn horror hotel hover hub huge humble humor
hunt hurry hurt husband hybrid icon ideal identify idle ignore ill image
imagine immense immune impact import impose impress improve impulse inch include
income increase index indoor infant infect inflate inform ingredient initial
injury inner innocent input insect inside insight insist inspire install
instant instead insult intact intend intense interact interest internal
interpret interrupt interval invent invest invite involve island issue item
ivory jaguar january jazz jeans jelly join joint joke journal journey joy
judge juice jump jungle junior junk just kangaroo keen keep kernel key kick
kidney kingdom kiss kit knee knife knock know label labor ladder lady lamp
land lane language lantern large laser last late laugh laundry lava lawn
lawsuit layer lazy lead leaf league lean learn leather leave lecture legal
legend leisure lend length lens lesson lever liberty license lift light like
limb limit linen link liquid list listen little live load loan lobster local
locate lock lodge logic lonely long look loose lord lose loss loud lounge loyal
luck luggage lumber lunar luxury lyric machine magic magnet maid mail main
maintain major make mammal manage manner mansion manual maple marble march
margin marine marriage mask mass master match material math matter maximum maze
meadow mean measure meat medal media melody melt memory mental mention menu
mercy mere merit merry mesh message meter method middle might mild mile mill
mimic mind minimum minor miracle misery miss mistake mix mobile mode model
modern modest monitor monster mood moral more moreover mosquito motion motor
mount mouse mouth move much mud muscle mushroom music must mutual mystery myth
nail narrow nasty nation native nature navy near neat necessary neck need
negative neglect neighbor neither nerve nest net network neutral never new next
nice noble noise nominate noodle noon nor normal north nose notable note
nothing notice notion novel now nuclear nurse nut oak obey object oblige
obscure observe obtain obvious occur ocean odd off offer officer often oil old
olive olympic omit once onion online only open opera opinion oppose option
orbit orchard order organ origin other otter ought ounce outcome outer output
outside oval oven over overall owe own owner oxygen oyster pace pack paddle
page pain paint pair palm panda panel panic panther parade parcel pardon park
part partner pass past patch path patient patrol pattern pause pave pay peace
peak peanut peasant peculiar pedal peer penalty pencil people pepper perfect
perform perhaps period permit person pet phase photo phrase piano pick picture
piece pig pigeon pile pilot pine pink pioneer pipe pitch pity pizza plain plan
plane planet plant plastic plate play please pledge plenty plot plug plum
plunge plural plus poem poet point polar policy polish polite poll pond pony
pool popular port portion pose position possess post potato potential pound
pour powder praise predict prefer premise premium prepare presence present
president press pretty prevent price pride priest prime print prior prison
private prize problem proceed process produce profit program project promise
prompt proof proper property prosper protect proud prove provide public pudding
pull pulp pulse pumpkin punch pupil purchase purity purpose pursue push put
puzzle pyramid quality quantum quarter question quick quiet quit quite quote
rabbit raccoon race radar radio rail raise rally ranch random range rapid rare
rate rather ratio raven raw reach react read ready real realm rear reason
rebel recall receive recent recipe record recycle reduce refer reform refuse
region regret regular reject relax release rely remain remark remember remind
remote remove render rent repair repeat replace report rescue resemble reserve
resist resource respect respond rest restore result resume retain retire return
reunion reveal revenue review reward rhythm rib ribbon rice rich ride ridge
rifle right rigid ring riot ripple risk rival roast robot robust rocket rogue
role roll rookie root rope rose rotate rough round route royal rubber rude rug
rule run rural sad saddle safe sail sale salon salute same sample sand satisfy
sauce save say scale scan scare scatter scene schedule scheme science scissors
score scout scrap screen script scrub search season seat second section secure
seed seek seem segment select sell seminar senior sense sentence separate series
serious serve session set settle seven severe sew shade shaft shake shallow
share shark sharp shave shear shed sheep sheet shelf shell sheriff shield shift
shine ship shock shoe shoot shop shore short shot should shoulder shout shove
show shower shut shy sick side sigh sight sign signal silence silk silly
similar simple since sing single sink sir site six size ski skill skin sky
slam sleep slice slide slim slip slope slow small smart smell smile smoke
smooth snap soap soccer social sock soda sofa soft solar soldier solid
solution solve some son song soon sophisticated sorry sort soul sound soup
source south space spare spark speak special speed spell spend sphere spice
spider spill spin spirit split sponsor spoon sport spot spring square squeeze
squirrel stable stadium staff stage stamp stand stare start state status stay
steady steal steep stem step stick still sting stock stomach stool stove
straight strange strategy stream strength stress stretch strict strike string
strip stroke strong structure studio study stuff stupid style subject submit
substance subtle suburb succeed such sudden suffer sugar suggest suit super
supply supreme sure surface surge surprise surround survey survive suspect
sustain swallow swear sweat sweep sweet swim swing switch sword symbol symptom
syrup tackle tail take tale talent talk tall tank tape target task taste tattoo
tax teach tear technical teen tell temper tempo tempt ten tenant tend tennis
tense tent term terrible test text thank theme theory therapy there thick thief
thin thing think third thirst thirty this thorn thorough thought thousand
thread threat three thrill thrive throw thumb thunder ticket tide tidy tie
tiger tight tile till timber tin tiny tip tire tissue title toast tobacco
today toe together toilet token tomato tomorrow ton tone tongue tonight too
tool tooth top topic toss total touch tough tour toward towel town toy trace
track trade tradition traffic trail train transfer trap travel tray tread treat
tree tremble trend trial tribe trick trigger trim trio trip troop trouble
truck true truly trumpet trust truth try tube tumble tuna turkey turn tutor
twice twin twist two type typical ugly ultimate umbrella unable unaware uncle
uncover under undo uniform union unique unit universe unknown unlock until
unusual update upgrade upon upper upset urban urge usage use used useful usual
utility utmost vacant vacuum vague vain valley value van vanish vapor various
vary vast vegetable vehicle velvet vendor venture venue verb verdict version
very vessel veteran via vibrate vice victory video view vintage vinyl violent
virtual virus visible vision visit vital vivid vocal voice void volcano volume
vote voyage wage wagon waist wait wake walk walnut wander want ward warm warn
wash waste watch wave way weak wealth weapon wear weave web wedding week weigh
weird welcome west wet whale what wheat wheel when where whip whisper white
whole wide wife wild will win wind window wine wing wink wipe wire wisdom wise
wish witch with withdraw witness wolf wonder wood wool word work world worry
worth wrap wreck wrestle wrist write wrong yard year yellow yes yesterday yet
yield yoga young youth zebra zero zone zoo
`;

const BASE_WORDS_C = `
went gone took taken saw seen came gave given told found thought brought bought
caught taught spoke spoken wrote written drove driven chose chosen broke broken
wore worn grew grown knew known threw thrown drew drawn flew flown sang sung
drank drunk swam swum began begun ran run sat stood heard held kept left felt
met paid sent built spent lost won led read said made did done got gotten
became become began forgot forgotten hid hidden rode ridden shook shaken stole
stolen woke woken bore borne tore torn swore sworn froze frozen bit bitten
blew blown rang rung sank sunk sprang sprung stuck struck dug swung hung fed
fought sought sold slept swept wept bent lent meant dealt dreamt leapt learnt
bigger biggest smaller smallest faster fastest slower slowest taller tallest
shorter shortest longer longest stronger strongest weaker weakest richer
richest poorer poorest happier happiest easier easiest harder hardest better
best worse worst more most less least nearer nearest farther farthest deeper
deepest higher highest lower lowest wider widest narrower narrowest thicker
thickest thinner thinnest heavier heaviest lighter lightest brighter brightest
darker darkest louder loudest softer softest rougher roughest smoother
smoothest sharper sharpest duller dullest sweeter sweetest bitterer bitterest
quickly slowly happily sadly easily hardly nearly really truly fully surely
gently softly loudly quietly bravely kindly wisely foolishly carefully
carelessly suddenly finally recently probably possibly certainly definitely
usually often sometimes rarely always never ever already still yet just even
also only very quite rather pretty fairly almost nearly mostly mainly simply
golden silver diamond emerald sapphire ruby topaz opal jade amber ivory silk
velvet satin linen cotton leather marble granite crystal glass wooden iron
steel bronze copper brass tin lead zinc nickel chrome platinum titanium
heist vault crack lock key safe code alarm guard escape tunnel secret hidden
stolen treasure fortune jackpot lottery prize reward bounty riches wealthy
million billion fortune lucky charm magic spell wizard witch dragon knight
castle kingdom empire throne crown royal noble prince princess duke duchess
pirate sailor captain anchor harbor lighthouse island ocean wave tide storm
sail ship boat canoe kayak raft ferry yacht cruise voyage journey adventure
quest treasure map compass lantern torch candle mirror window door gate bridge
tower dungeon prison chain rope ladder keyhole lockpick safebox strongbox
banker teller cashier vaultdoor alarmbell spotlight searchlight getaway
hideout lookout ambush trap snare net cage pitfall decoy disguise mask cloak
shadow whisper silent sneaky clever cunning sly crafty tricky sneaking
stealthy nimble swift rapid speedy hasty hurried rushed urgent instant sudden
abrupt gradual steady constant endless eternal timeless ancient antique vintage
classic modern futuristic retro rustic elegant fancy plain simple complex
intricate delicate sturdy fragile solid hollow empty full heavy light dense
sparse thick thin wide narrow broad deep shallow high low tall short long
round square triangular circular spiral curved straight bent twisted coiled
bright dark dim glowing shining sparkling glittering gleaming radiant vivid
pale faded dull glossy matte rough smooth silky soft hard sharp blunt pointed
round flat uneven level slanted steep gentle abrupt gradual sudden smooth
`;

const BASE_WORDS_D = `
phantom smuggle crimson bandit harbor castle pirate outlaw jewelry escapade
fortress sparkle treasury vaulting richness captive smuggler lantern sapphire
midnight glitter fortune diamond emerald jackpot mystery capture silence
velvet treasure locksmith getaway hideout lookout ambush decoy disguise
stealth nimble cunning crafty sneaky bandits harbors castles pirates outlaws
escapades fortresses sparkles captives smugglers lanterns phantoms fortunes
glittery richnesses treasuries sapphires midnights emeralds diamonds
`;

const BASE_WORDS_E = `
cat dog box stop run sun egg sky top map cup hat bed red big hot cold warm
cool dry wet soft hard fast slow high low tall short long wide thin thick
deep shallow bright dark light heavy plan drop shop chat quiz buzz jazz fizz
children women men teeth feet geese mice people person human child baby
star moon love hate like want need hope wish dream fear joy anger peace
war fight battle win lose draw play game sport ball team race jump swim
sing dance read write speak listen watch look see hear smell taste touch
eat drink sleep wake walk talk laugh cry smile shout whisper scream
open close start stop begin end finish win lose buy sell pay cost spend
save give take bring carry send receive show hide find lose keep hold
put set lay sit stand lie fall rise grow cut break fix build make do
go come arrive leave stay wait meet visit travel drive ride fly sail
rain snow wind storm cloud thunder lightning rainbow sunshine shadow
fire water earth air stone wood metal glass paper cloth plastic leather
food bread rice meat fish fruit cake milk cheese egg apple banana
home house room door window wall floor roof kitchen garden street road
town city village farm school shop store market bank hotel office park
book page word letter story song music movie picture photo game toy
friend family mother father sister brother baby child man woman boy girl
king queen prince guard thief pirate captain soldier doctor teacher
gold silver diamond ruby pearl jewel crown treasure vault secret key
lock chain rope ladder tunnel bridge tower castle temple palace cabin
cat dog bird fish horse sheep goat pig cow duck frog bear wolf lion
tiger zebra monkey elephant giraffe turtle snake spider butterfly bee
`;

function pluralForm(word) {
  if (/(s|x|z|ch|sh)$/.test(word)) return word + 'es';
  if (/[^aeiou]y$/.test(word)) return word.slice(0, -1) + 'ies';
  return word + 's';
}

function vowelGroupCount(word) {
  const groups = word.match(/[aeiou]+/g);
  return groups ? groups.length : 0;
}

function doublesFinalConsonant(word) {
  return vowelGroupCount(word) === 1 && /[^aeiou][aeiou][^aeiouwxy]$/.test(word);
}

function pastForm(word) {
  if (/e$/.test(word)) return word + 'd';
  if (/[^aeiou]y$/.test(word)) return word.slice(0, -1) + 'ied';
  if (doublesFinalConsonant(word)) return word + word[word.length - 1] + 'ed';
  return word + 'ed';
}

function ingForm(word) {
  if (/ie$/.test(word)) return word.slice(0, -2) + 'ying';
  if (/[^aeiou]e$/.test(word) && !/(ee|ye|oe)$/.test(word)) return word.slice(0, -1) + 'ing';
  if (doublesFinalConsonant(word)) return word + word[word.length - 1] + 'ing';
  return word + 'ing';
}

export function buildDictionary() {
  const dictionary = new Set();
  const base = (BASE_WORDS_A + ' ' + BASE_WORDS_B + ' ' + BASE_WORDS_C + ' ' + BASE_WORDS_D + ' ' + BASE_WORDS_E)
    .split(/\s+/)
    .filter((word) => word.length >= 3 && word.length <= 9);
  for (const word of base) {
    if (word.length >= 4) dictionary.add(word);
    const plural = pluralForm(word);
    if (plural.length <= 9) dictionary.add(plural);
    const past = pastForm(word);
    if (past.length <= 9) dictionary.add(past);
    const ing = ingForm(word);
    if (ing.length <= 9) dictionary.add(ing);
  }
  return dictionary;
}

export const DICTIONARY = buildDictionary();

export function isDictionaryWord(word) {
  return DICTIONARY.has(word.toLowerCase());
}

export function dictionarySize() {
  return DICTIONARY.size;
}
