import { simplu } from './text';

// Cuvinte de casa pe care un model mic le incurca. Radacina romaneasca -> termenul englezesc cautat in arhive.
// Prima potrivire castiga, deci formele mai lungi stau inaintea celor scurte.
const DIC = `robinet:faucet, lavoar:sink, chiuvet:sink, sifon:drain, teava:pipe, tevi:pipe, tevil:pipe, cada:bathtub, dus:shower, wc:toilet, toalet:toilet,
rezervor:tank, furtun:hose, garnitur:gasket, boiler:boiler, central:boiler, calorifer:radiator, priza:outlet, prize:outlet, intrerupator:switch,
sigurant:breaker, bec:bulb, becul:bulb, cablu:cable, fir:wire, surub:screw, diblu:anchor, dibl:anchor, burghi:bit, bormasin:drill,
surubelnit:screwdriver, cutit:knife, fierastrau:saw, ciocan:hammer, balama:hinge, usa:door, usi:door, geam:window, fereas:window, ferest:window,
gresie:tile, faiant:tile, parchet:flooring, zugrav:paint, vopse:paint, glet:plaster, tencuial:plaster, acoperis:roof, jgheab:gutter, mucegai:mold,
izola:insulation, ulei:oil, frana:brake, frane:brake, placut:pads, baterie:battery, acumulator:battery, cauciuc:tire, anvelop:tire, roata:wheel,
pana:puncture, radiator:radiator, motor:engine, parbriz:windshield, alternator:alternator, bujii:spark, far:headlight, frigider:refrigerator, masina
de spalat:washer, televizor:tv, telefon:phone, ecran:screen, laptop:laptop, calculator:computer, imprimant:printer, rosii:tomato, castravet:cucumber,
ardei:pepper, vinet:eggplant, pom:tree, pomi:tree, compost:compost, gazon:lawn, albin:bee, gain:chicken, foc:fire, adapost:shelter, busol:compass,
nod:knot, noduri:knot, fantan:well, filtru:filter, bicicleta:bicycle, lant:chain,
drujb:chainsaw, motocoas:trimmer, motosap:tiller, polizor:grinder, sudur:welding, sudez:welding, sudat:welding, letcon:soldering, cositor:solder,
pompa:pump, pompe:pump, hidrofor:pump, burlan:gutter, scara:ladder, ciment:cement, beton:concrete, caramid:brick, mortar:mortar, lemn:wood, scandur:board, placaj:plywood,
adeziv:glue, lipici:glue, silicon:caulk, soba:stove, sobe:stove, semineu:fireplace, lumanar:candle, sapun:soap, detergent:detergent, paine:bread, aluat:dough, maia:sourdough,
carne:meat, pescui:fishing, undit:fishing, branz:cheese, lapte:milk, oua:egg, cartof:potato, ceapa:onion, usturoi:garlic, varza:cabbage, muratur:pickles, miere:honey,
orez:rice, fasole:beans, porumb:corn, grau:wheat, semint:seeds, rasad:seedling, sera:greenhouse, capsun:strawberry, strugur:grape, iepur:rabbit, capra:goat, capre:goat, porc:pig,
soarec:mouse, sobolan:rat, furnic:ants, gandac:cockroach, tantar:mosquito, viespe:wasp, viespi:wasp, purici:fleas, plosnit:bedbugs, molii:moths, cuptor:oven, aragaz:stove,
aspirator:vacuum, uscator:dryer, espressor:espresso, microunde:microwave, aer conditionat:air conditioner, ventilator:fan, generator:generator, invertor:inverter, panou solar:solar panel,
panouri solare:solar panel, transformator:transformer, condensator:capacitor, rezistent:resistor, router:router, antena:antenna, tableta:tablet, tastatur:keyboard, fermoar:zipper, nastur:button,
pantof:shoes, bocanc:boots, cort:tent, rucsac:backpack, lanterna:flashlight, topor:axe, lopata:shovel, piulit:nut, cuie:nail, clest:pliers, nivela:level, pivnit:basement, umezeal:moisture,
condens:condensation, termopan:window, scurger:drain, infundat:clogged, rugin:rust, ambreiaj:clutch, antigel:coolant, esapament:exhaust, curea:belt`.replace(/\s+/g, " ").split(", ").map((x) => x.split(':'));
const SCURT = 4; // radacinile foarte scurte trebuie sa fie cuvantul intreg

export function termeni(q) {
  const t = simplu(q), cuv = t.split(/[^a-z0-9]+/).filter(Boolean), out = [];
  for (const [ro, en] of DIC) {
    const da = ro.includes(' ') ? t.includes(ro) : cuv.some((c) => c === ro || (ro.length > SCURT && c.startsWith(ro)) || (ro.length <= SCURT && ro.length > 2 && c.startsWith(ro) && c.length <= ro.length + 3 && ['ul', 'ului', 'uri', 'uril', 'le', 'ui'].includes(c.slice(ro.length))));
    if (da && !out.includes(en)) out.push(en);
  }
  return out;
}
