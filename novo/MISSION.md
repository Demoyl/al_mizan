# Al-Mizan NOVO: camada de órbita
Pergunta da peça: quem está fotografando Gaza agora, e quando passa de novo?

## Referenciais e tempo
- Entrada: elementos médios GP em OMM (JSON do CelesTrak), modelo SGP4. Saída do SGP4 em **TEME**, km e km/s.
- TEME para Terra fixa por GMST (sem movimento do polo), depois WGS84: latitude, longitude e altura.
- Tempo dos elementos e da tela: **UTC** na conta, hora de Gaza na tela. O modelo usa UTC no lugar de UT1 (diferença menor que 0,9 s).
- ICRS, GCRF, EME2000, TT e TDB não são usados. Não misturar com TEME.
- `mean motion` em voltas por dia no OMM; ângulos em graus na entrada e radianos na conta.

## Contrato
```ts
interface Omm { OBJECT_NAME: string; NORAD_CAT_ID: number; EPOCH: string /* UTC */; MEAN_MOTION: number /* rev/dia */;
  ECCENTRICITY: number; INCLINATION: number /* graus */; RA_OF_ASC_NODE: number; ARG_OF_PERICENTER: number; MEAN_ANOMALY: number;
  BSTAR: number; MEAN_MOTION_DOT: number; MEAN_MOTION_DDOT: number }
interface Ponto { t: Date; lat: number; lon: number; alt: number /* km */; vel: number /* km/s */; sol: boolean }
interface Passagem { inicio: Date; pico: Date; fim: Date; elev: number /* graus */; dia: boolean }
```
## Regras
- Número de catálogo sempre numérico (há objetos acima de 100.000 e eles não existem em TLE).
- Elementos com mais de 14 dias: mostrar aviso; com mais de 30 dias, não calcular passagem.
- Falhou o serviço: dizer que falhou. Nunca usar órbita inventada.
- Conta conferida contra solução analítica (período de Kepler, precessão J2) em teste.
- Horizons, Space-Track e N2YO ficam fora do navegador (chave, política de uso ou leitura barrada). Hoje não são usados.
