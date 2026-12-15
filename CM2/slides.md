---
theme: slidev-theme-mobileai
title: "Outils Mathématiques pour le Machine Learning — Statistiques inférentielles"
author: "Leombattista Donati"
class: cover-slide
hideInToc: true
---

# Outils Mathématiques pour le Machine Learning

<div class="cover-subtitle">Statistiques inférentielles</div>

<div class="cover-meta">
  <strong>Leombattista Donati</strong> · leo.donati@univ-cotedazur.fr<br>
  M1 MIAGE — DS4H — Université Côte d'Azur · 2025–2026
</div>

---
title: "Estimations"
level: 1
---

# Statistiques inférentielles

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Partie 2 : Statistiques inférentielles</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '1.'">
    <h3>1. Estimations</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>

---
title: "Estimations"
level: 3
---

# Estimations

<div class="ppt-cols-equal">
<div>

</div>
<div>

</div>
</div>

---
title: "Échantillonnage"
level: 2
class: section-slide
---

<div class="section-kicker">1. Estimations</div>

# Échantillonnage

---
title: "Estimation"
level: 3
---

# Estimation

<div class="block-defn">
<div class="block-title">Problématique</div>

En général, on ne peut pas étudier un caractère sur la population tout entière, et on n'a accès qu'à un 
<span class="text-red"><strong>échantillon</strong></span> sur lequel on peut procéder à différentes mesures (moyenne, écart-type, etc...).<br>
Questions : 

1. quel est le lien entre les indicateurs mesurés sur l'échantillon et le même indicateur sur la population tout entière ?
2. que peut-on inférer à partir de l'échantillon ?
3. Avec quelle certitude ?

</div>

---
title: "Estimation"
level: 3
---

# Estimation

<div class="block-defn">
<div class="block-title">Modélisation</div>

Pour donner des réponses, on utilise la théorie des probabilités en modélisant

1. ce qu'est un sondage
2. ce qu'est un échantillon probabilistes
3. ce qu'est un bon estimateur
4. ce qu'est un intervalle de confiance

</div>

---
title: "Echantillonnage"
level: 3
---

# Echantillonnage

<div class="block-defn">
<div class="block-title">Définition</div>

Procéder à un <span class="text-red"><strong>échantillonage</strong></span> (on dit aussi un sondage) d'un caractère sur une population consiste à choisir un échantillon et étudier ce caractère 
sur cet échantillon.<br>
A la suite de l'échantillonnage, si l'échantillon est de taille $n$, on obtient une liste de valeurs du caractère étudié

$$
(x_1, x_2,\ldots, x_n)\in\mathbb{R}^n
$$

</div>

---
title: "Echantillon"
level: 3
---

# Echantillon

<div class="block-defn">
<div class="block-title">Modélisation</div>

On considère que le  choix d'un échantillon de taille $n$ correspond à 
un tirage au sort <span class="text-red"><strong>avec remise</strong></span> de $n$ individus, 
dans lequel tous les individus ont une probabilité identique d'être choisis.<br>
Le choix de l'échantillon de taille $n$ est donc une <span class="text-red"><strong>expérience aléatoire</strong></span> dont l'univers est l'ensemble 
des $n$-uplets d'individus de la population : $\Omega = E^n$ si $E$ représente la population totale.

</div>

<div class="block-defn">
<div class="block-title">Remarque</div>

De cette façon l'échantillon est assuré d'être <span class="text-red"><strong>représentatif</strong></span>, et les mesures des composants de 
l'échantillon <span class="text-red"><strong>indépendantes</strong></span> entre elles.

</div>

---
title: "Sondage"
level: 3
---

# Sondage

<div class="block-defn">
<div class="block-title">Modélisation</div>

La mesure du caractère sur un échantillon est modélisé par $n$ variables aléatoires réelles

$$
X_1, X_2, \ldots, X_n
$$

où pour chaque échantillon $e\in\Omega$ (un événement élémentaire),

$$
X_i(e)
$$

donne la valeur du caractère étudié sur le $i$--ème individu de l'échantillon $e$.

</div>

---
title: "Echantillon probabiliste"
level: 3
---

# Echantillon probabiliste

<div class="block-defn">
<div class="block-title">Définition</div>

Le vecteur aléatoire $\mathbf{X} = (X_1, X_2,\ldots, X_n)$
modélise alors le sondage : il est appelé <span class="text-red"><strong>échantillon probabiliste</strong></span>.

- chaque composante $X_i$ est une <span class="text-red"><strong>variable aléatoire</strong></span> réelle définie sur $\Omega$.
- toutes les v.a. $X_i$ sont deux à deux <span class="text-red"><strong>indépendantes</strong></span>,
- toutes les v.a. $X_i$ ont la même loi qui est appelée <span class="text-red"><strong>loi mère</strong></span>

</div>

<div class="block-defn">
<div class="block-title"></div>

La loi mère est, en général, inconnue  et le but des statistiques inférentielles
est d'en savoir plus grâce aux sondages.

</div>

---
title: "Echantillon probabiliste"
level: 3
---

# Echantillon probabiliste

<div class="block-defn">
<div class="block-title">Réalisation de $\mathbf{X}$</div>

Pour chaque choix d'échantillon $e\in\Omega$, on a 

$$
\mathbf{X}(e) = (x_1, x_2,\ldots, x_n) = (X_1(e), X_2(e),\ldots, X_n(e))
$$

qui est une <span class="text-red"><strong>réalisation de $\mathbf{X}$</strong></span>.<br>
Si on considère $n$ réels
$
c = (c_1, c_2, \ldots, c_n)\in\mathbb{R}^n
$
alors

$$
P(\mathbf{X} = c)
$$

représente la probabilité d'avoir un échantillon $e$ sur lequel la valeur du caractère soit $c$.

</div>

---
title: "Exemple : estimer l'espérance"
level: 2
class: section-slide
---

<div class="section-kicker">1. Estimations</div>

# Exemple : estimer l'espérance

---
title: "Estimation de l'espérance"
level: 3
---

# Estimation de l'espérance

<div class="block-defn">
<div class="block-title">Problématique</div>

On veut estimer la valeur $m$ de l'<span class="text-red"><strong>espérance</strong></span> de la loi mère d'un caractère numérique sur une population avec un sondage de taille $n$ :

- sur un échantillon $e$, les valeurs du caractère sont $(x_1, x_2,\ldots, x_n)$ et donc la moyenne <span class="text-red"><strong>empirique $m_e$</strong></span> sur l'échantillon $e$ est              
$$
m_e = \frac{1}{n} \sum_{i=1}^n x_i
$$

</div>

---
title: "Estimation de l'espérance"
level: 3
---

# Estimation de l'espérance

<div class="block-defn">
<div class="block-title">Modélisation</div>

Soit $\mathbf{X} = (X_1,X_2, \ldots, X_n)$ le vecteur aléatoire qui représente l'échantillon probabiliste; alors par définition $E(X_i) = m$<br> 
et si on définit la 
variable aléatoire 

$$
\overline{X} = \frac{1}{n} \sum_{i=1}^n X_i
$$

on a que $m_e$ est une réalisation de $\overline{X}$.

$$
m_e = \overline{X}(e)
$$

</div>

---
title: "Estimateur de l'espérance"
level: 3
---

# Estimateur de l'espérance

<div class="block-defn">
<div class="block-title">Définition</div>

On dit que 

- $\overline{X}$ est un <span class="text-red"><strong>estimateur</strong></span> du paramètre $m$
- $m_e$ est une <span class="text-red"><strong>estimation ponctuelle</strong></span> de $m$

</div>

<div class="block-defn">
<div class="block-title">Remarque</div>

Un estimateur est une variable aléatoire fonction des variables aléatoires $X_i$ qui composent l'échantillon probabiliste.

</div>

---
title: "Propriété de l'estimateur"
level: 3
---

# Propriété de l'estimateur

<div class="block-prop">
<div class="block-title">Proposition</div>

Comme $E(X_i) = m$ et par linéarité on a :

$$
E(\overline{X}) = E\left(\frac{1}{n} \sum_{i=1}^n X_i\right)
= \frac{1}{n}  \sum_{i=1}^n E(X_i) = m
$$

Et si $\sigma(X_i) = \sigma$ comme les $X_i$ sont indépendantes, on a :

$$
\sigma^2(\overline{X}) = \sigma^2\left(\frac{1}{n} \sum_{i=1}^n X_i\right)
= \frac{1}{n^2}  \sum_{i=1}^n \sigma^2(X_i) =   \frac{n\sigma^2}{n^2}  = \frac{\sigma^2}{ {n} }
$$

Donc $\sigma(\overline{X}) = \frac{\sigma}{\sqrt{n} }$

</div>

---
title: "Qualité de l'estimateur"
level: 3
---

# Qualité de l'estimateur

<div class="block-defn">
<div class="block-title">Définition</div>

- $E(\overline{X}) = m$ donc l'estimateur $\overline{X}$ est un  <span class="text-red"><strong>estimateur sans biais</strong></span> de $m$. Cela signifie que les estimations ponctuelles de $m$ à partir d'échantillons seront centrées autour de $m$.
- $\sigma(\overline{X}) = \frac{\sigma}{\sqrt{n} }$ dit que si $n$ est grand alors l'écart moyen entre les estimations ponctuelles et $m$ devient petit.

En conclusion $\overline{X}$ est un <span class="text-red"><strong>estimateur convergent</strong></span> du paramètre << Espérance >>.

</div>

---
title: "Estimateurs"
level: 2
class: section-slide
---

<div class="section-kicker">1. Estimations</div>

# Estimateurs

---
title: "Estimateur convergent"
level: 3
---

# Estimateur convergent

<div class="block-defn">
<div class="block-title">Définition</div>

- Soit $\mathbf{X}=(X_1, X_2, \ldots,X_n)$ un échantillon probabiliste qui modélise un sondage,
- un nombre $\theta$ qui est un paramètre de la loi mère que l'on cherche à estimer,
- $B = B(X_1, X_2, X_n)$ une variable aléatoire qui dépend des v.a. $X_1, X_2, \ldots, X_n$ ;

On dit que $B$ est un <span class="text-red"><strong>estimateur convergent</strong></span> de $\theta$ si

1. $E(B) = \theta$
2. $Var(B)\rightarrow 0$ quand $n\rightarrow\infty$

</div>

---
title: "Estimateur convergent"
level: 3
---

# Estimateur convergent

<div class="block-defn">
<div class="block-title">Utilité</div>

Si $B$ est un estimateur convergent du paramètre $\theta$ de la loi mère, alors à partir d'un échantillon de valeurs $(x_1, x_2, \ldots, x_n)$ obtenues par sondage on peut considérer que la valeur

$$
\hat{\theta} = B(x_1, x_2, \ldots, x_n)
$$

est une bonne estimation de $\theta$ ; d'autant plus que $n$ est grand.

</div>

<div class="block-defn">
<div class="block-title">Remarque</div>

On a vu que $\overline{X}= \frac{1}{n}(\sum X_i)$ est un bon estimateur de l'espérance donc la moyenne $m_e$ mesurée sur l'échantillon est une bonne estimation du paramètre $m$.

</div>

---
title: "Estimateur pour la variance"
level: 3
---

# Estimateur pour la variance

<div class="block-prop">
<div class="block-title">Proposition</div>

L'estimateur empirique de la variance est 

$$
V' = \frac{1}{n}\sum_{i=1}^n (X_i- \overline{X})^2 = \frac{1}{n}\sum_{i=1}^n X_i^2 - \overline{X}^2
$$

est un estimateur <span class="text-red"><strong>biaisé</strong></span> de la variance $\sigma^2$ de la loi mère car :

$$
E(V') = \sigma^2 \frac{n-1}{n} \neq \sigma^2
$$

En revanche $V = \frac{n}{n-1} V'$ est un estimateur sans biais et convergent pour $\sigma^2$

</div>

---
title: "Estimateur pour la variance"
level: 3
---

# Estimateur pour la variance

<div class="block-defn">
<div class="block-title">Application</div>

Si, à partir d'un échantillon de valeurs $(x_1, x_2, \ldots, x_n)$ obtenues par sondage, on mesure la variance $\sigma_e^2$ et l'écart-type $\sigma_e$, 
alors une bonne estimation de la variance et de l'écart-type de la loi mère sont

$$
\hat{\sigma^2} = V(x_1,x_2,\ldots,x_n) = \sigma_e^2\frac{n}{n-1} = \frac{1}{n-1}\sum_{i=1}^n (x_i-m_e)^2
$$

et 

$$
\hat{\sigma} = \sigma_e\sqrt{\frac{n}{n-1} }
$$

</div>

---
title: "Estimateur pour une proportion"
level: 3
---

# Estimateur pour une proportion

<div class="block-prop">
<div class="block-title">Proposition</div>

Si l'on cherche à estimer quelle proportion $p$ de la population présente une caractéristique donnée, alors dans un échantillon probabiliste $\mathbf{X} = (X_1, X_2, \ldots, X_n)$ chaque v.a. $X_i$ suit une loi de Bernoulli de paramètre $p$.<br>
Donc $\sum_{i=1}^n X_i$ suit une loi Binomiale ${\cal B}(n,p)$ d'espérance $np$ et variance $np(1-p)$<br>
Du coup $\overline{X}= \frac{1}{n}\sum_{i=1}^n X_i$ a pour espérance $p$ et variance $\frac{p(1-p)}{n}$<br>
\ <br>
<strong>Conclusion</strong> :  <span class="text-red"><strong>$\overline{X}$ est un estimateur convergent de $p$</strong></span>.

</div>

---
title: "Estimateur pour une proportion"
level: 3
---

# Estimateur pour une proportion

<div class="block-defn">
<div class="block-title">Application</div>

Dans notre cas les valeurs $(x_1, x_2, \ldots, x_n)$ obtenues par sondage, sont soit 1 ou 0 selon que le $i$--ème individu présente ou pas la caractéristique dont on cherche à estimer la proportion.<br>
Alors une bonne estimation de $p$ est 

$$
\hat{p} = \frac{x_1+x_2+\cdots + x_n}{n} = \frac{k}{n}
$$

où $k$ est le nombre d'individus de l'échantillon qui présentent la caractéristique (le nombre de 1 !)

</div>

---
title: "Trouver un estimateur"
level: 3
---

# Trouver un estimateur

<div class="block-defn">
<div class="block-title">Méthode des moments</div>

Pour trouver un estimateur pour un paramètre $\theta$ de la loi  mère $X$, une façon de procéder consiste à étudier les <span class="text-red"><strong>moments</strong></span> de $X$ pour trouver celui dont la formule fait intervenir $\theta$. 

En calculant ce moment sur l'échantillon, on obtient une estimation de $\theta$.

</div>

---
title: "Méthode des moments"
level: 3
---

# Méthode des moments

<div class="block-ex">
<div class="block-title">Exemple : Loi uniforme</div>

Si les v.a. $X_i$ suivent une loi uniforme sur $]-\theta, \theta[$ et l'on veut trouver un estimateur pour $\theta$, les moments donnent :

$$
m_1 = E(X_i) = 0, \ m_2 = E(X_i^2) = Var(X_i) + E(X_i)= \frac{\theta^2}{3}
$$

Donc l'estimateur de $\theta^2$ est <span class="text-red"><strong>$B = \frac{3}{n}\sum_{i=1}^n X_i^2$</strong></span><br>
sans biais car 
$$
E(B) = \frac{3}{n}\sum_{i=1}^n E(X_i^2) = \frac{3}{n}\sum_{i=1}^n \frac{\theta^2}{3} = \theta^2
$$

</div>

---
title: "Trouver un estimateur"
level: 3
---

# Trouver un estimateur

<div class="block-defn">
<div class="block-title">Méthode du maximum de vraisemblance</div>

La méthode du maximum de vraisemblance se base sur les valeurs observées sur l'échantillon en considérant qu'elles  correspondent aux valeurs les plus probables.

1. On trouve la <span class="text-red"><strong>fonction de vraisemblance</strong></span>             
$$
L(\theta, x_1, x_2,\ldots, x_n) = P(X_1=x_1) P(X_2=x_2) \cdots P(X_n=x_n)
$$

2. On cherche la valeur $\hat{\theta} = f(x_1, x_2, \ldots,x_n)$ qui maximise $L$ : <span class="text-red"><strong>estimation de maximum de vraisemblance</strong></span>
3. La variable aléatoire $\Theta = f(X_1, X_2, \ldots,X_n)$ est <span class="text-red"><strong>l'estimateur de maximum de vraisemblance (EMV)</strong></span>

</div>

---
title: "Intervalles de confiance"
level: 1
---

# Statistiques inférentielles

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Partie 2 : Statistiques inférentielles</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '2.'">
    <h3>2. Intervalles de confiance</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>

---
title: "Principe"
level: 2
class: section-slide
---

<div class="section-kicker">2. Intervalles de confiance</div>

# Principe

---
title: "Intervalle de confiance"
level: 3
---

# Intervalle de confiance

<div class="block-defn">
<div class="block-title">Principe</div>

Quand on connaît la loi de l'estimateur $B$ d'un paramètre $\theta$ on peut l'utiliser pour obtenir une fourchette de valeurs 

$$
[\theta_1; \theta_2]
$$

appelé <span class="text-red"><strong>intervalle de confiance du paramètre $\theta$</strong></span> avec un <span class="text-red"><strong>risque d'erreur $\alpha$</strong></span> de façon à ce que :

$$
P(B\in[\theta_1; \theta_2]) = 1 - \alpha
$$

Typiquement, on prend $\alpha = 0,01$ ou $0,05$

</div>

---
title: "Intervalle pour la moyenne"
level: 2
class: section-slide
---

<div class="section-kicker">2. Intervalles de confiance</div>

# Intervalle pour la moyenne

---
title: "Intervalle de confiance pour la moyenne"
level: 3
---

# Intervalle de confiance pour la moyenne

<div class="block-prop">
<div class="block-title">Proposition</div>

Soit $\mathbf{X} = (X_1, X_2,\ldots,X_n)$ un échantillon probabiliste tel que chaque $X_i$ a la même espérance $m$ et écart type $\sigma$;<br>
On a vu que $\overline{X} = \frac{1}{n}\sum_{i=1}^n X_i$ est un estimateur convergent pour $m$.<br>
Or le <span class="text-red"><strong>théorème central limite</strong></span> affirme que si $n$ est grand on peut approcher $\overline{X}$ par $Y$ où

$$
Y \leadsto {\cal N}(m, \frac{\sigma}{\sqrt{n} })
$$

Donc l'estimateur suit approximativement une loi normale !

</div>

---
title: "Cas où l'on connaît $\sigma$"
level: 3
---

# Cas où l'on connaît $\sigma$

<div class="block-prop">
<div class="block-title">Proposition</div>

On pose $U = \frac{Y-m}{\sigma/\sqrt{n} }$ alors $U \leadsto {\cal N}(0, 1)$.<br>

Si l'on fixe le risque d'erreur $\alpha$, et l'on trouve le réel $t$ tel que 
$
P\left(-t \leq U \leq t\right) = 1 - \alpha
$
alors on  a :

$$
\begin{array}{rccclcl}
P(-t & \leq & \frac{Y-m}{\sigma/\sqrt{n} } &\leq &t)    & =  & 1 - \alpha \\
P(-t\frac{\sigma}{\sqrt{n} } &\leq& Y - m &\leq& t\frac{\sigma}{\sqrt{n} })  & = & 1 - \alpha\\
P(Y-t\frac{\sigma}{\sqrt{n} } &\leq &m &\leq& Y + t\frac{\sigma}{\sqrt{n} })  & = & 1 - \alpha
\end{array}
$$

</div>

---
title: "Intervalle de fluctuation"
level: 3
---

# Intervalle de fluctuation

<div class="block-defn">
<div class="block-title">Définition</div>

On peut définir deux variables aléatoires

$$
T_1 = \overline{X}-t\frac{\sigma}{\sqrt{n} } \mbox{ et }
T_2 = \overline{X}+t\frac{\sigma}{\sqrt{n} }
$$

qui définissent un <span class="text-red"><strong>intervalle de fluctuation</strong></span>.

</div>

L'intervalle de fluctuation donne un intervalle de confiance lorsqu'on évalue $T_1$ et $T_2$ sur un échantillon concret.

---
title: "Pratiquement"
level: 3
---

# Pratiquement

<div class="block-defn">
<div class="block-title">En pratique (si l'on connaît $\sigma$)</div>

Si $e$ est un échantillon concret qui donne les valeurs $(x_1, x_2, \ldots, x_n)$ alors l'<span class="text-red"><strong>intervalle de confiance</strong></span> pour $m$ au seuil de risque $\alpha$ est

$$
\begin{array}{lclcc}
m_1 & = & T_1(e) & = & m_e -t\frac{\sigma}{\sqrt{n} }\\
m_2 & = & T_2(e) & = & m_e +t\frac{\sigma}{\sqrt{n} }
\end{array}
$$

La valeur de $t$ est donnée par  $t = F^{-1}(1-\alpha/2)$ donc :

| $\alpha$ | 0.01 | 0.05 | 0.10 |
| --- | --- | --- | --- |
| $t$ | 2.58 | 1.96 | 1.645 |

</div>

---
title: "Théorème de Fischer"
level: 3
---

# Théorème de Fischer

<div class="block-theo">
<div class="block-title">Théorème</div>

Soit $(X_1,X_2,\ldots,X_n)$ un échantillon aléatoire de loi mère $\cal{N}(m,\sigma)$, alors

1. $\overline{X}$ est un estimateur convergent de $m$
2. $S = \sqrt{V}$ est un estimateur de $\sigma$
3. $Q = \frac{n-1}{\sigma^2}V$ suit une loi du $\chi^2$ à $n-1$ degrés de liberté
4. $T = \frac{\overline{X}-m}{S/\sqrt{n} }$ suit une loi de Student à $n-1$ degrés de liberté

</div>

---
title: "Sans connaître l'écart-type"
level: 3
---

# Sans connaître l'écart-type

<div class="block-prop">
<div class="block-title">Proposition</div>

Comme $T = \frac{\overline{X}-m}{S/\sqrt{n} } \leadsto St(n-1)$ on peut connaître $t>0$ tel que 

$$
P(-t \leq T \leq t) = 1-\alpha
$$

Donc 

$$
\begin{array}{rccclcl}
P(-t & \leq & \frac{\overline{X}-m}{S/\sqrt{n} } &\leq &t)    & =  & 1 - \alpha \\
P(-t\frac{S}{\sqrt{n} } &\leq& \overline{X} - m &\leq& t\frac{S}{\sqrt{n} })  & = & 1 - \alpha\\
P(\overline{X}-t\frac{S}{\sqrt{n} } &\leq &m &\leq& \overline{X} + t\frac{S}{\sqrt{n} })  & = & 1 - \alpha
\end{array}
$$

</div>

---
title: "Pratiquement"
level: 3
---

# Pratiquement

<div class="block-prop">
<div class="block-title">Proposition</div>

1. Si la valeur de $t$ est calculée par la fonction quantile de la loi de Student à $n-1$ degrés de liberté,
2. Si $m_e$ et $\hat{\sigma}$ sont les estimations de l'espérance et de l'écart type à partir d'un échantillon de taille $n$
3. Alors l'intervalle de confiance pour $m$ au niveau de confiance $1-\alpha$ est donné par             
$$
m_1 = m_e - t\frac{\hat{\sigma} }{\sqrt{n} }             \mbox{ et }             m_2 = m_e + t\frac{\hat{\sigma} }{\sqrt{n} }
$$

</div>

---
title: "Comparaison"
level: 3
---

# Comparaison

<div class="block-defn">
<div class="block-title">Remarque</div>

Par rapport à la situation où l'on connaît la variance, on doit

- utiliser la loi de Student au lieu de la loi normale centrée réduite pour trouver $t$
- utiliser l'écart-type empirique corrigé $\hat{\sigma}$ en place de $\sigma$ que l'on ne connaît pas
- il faut vérifier que l'on peut approcher la loi  mère par une loi normale.

</div>

---
title: "Intervalle pour la variance"
level: 2
class: section-slide
---

<div class="section-kicker">2. Intervalles de confiance</div>

# Intervalle pour la variance

---
title: "Intervalle pour la variance"
level: 3
---

# Intervalle pour la variance

<div class="block-defn">
<div class="block-title">Proposition</div>

$V = \frac{1}{n-1}\sum_{i=1}^n (X_i-m_e)^2$ est un estimateur de la variance $\sigma^2$<br>
La variable aléatoire 

$$
Q = \frac{(n-1)V}{\sigma^2}
$$

suit une loi du $\chi^2$ à $n$ degrés de liberté.
Donc si l'on trouve $k_1$ et $k_2$ tels que 

$$
P(k_1\leq Q \leq k_2) = 1-\alpha
$$

alors on en déduit que 

$$
P\left(\frac{(n-1)V}{k_2} \leq \sigma^2 \leq \frac{(n-1)V}{k_1}\right) = 1-\alpha
$$

</div>

---
title: "Intervalle pour la variance"
level: 3
---

# Intervalle pour la variance

<div class="block-defn">
<div class="block-title">Pratiquement</div>

Si $F$ est la focntion de répartition de $Q\leadsto \chi^2(n)$
alors on doit avoir

$$
F(k_2) - F(k_1) = 1 - \alpha
$$

souvent on prend par exemple

$$
F(k_2) = 1-\alpha/2 \mbox{ et } F(k_1) = \alpha/2
$$

Et l'intervalle de confiance pour $\sigma^2$ au niveau de confiance $1-\alpha$ est

$$
v_1 = \frac{(n-1)\hat{\sigma}^2}{k_2} \mbox{ et }
v_2 = \frac{(n-1)\hat{\sigma}^2}{k_1}
$$

</div>

---
title: "Intervalle pour une proportion"
level: 2
class: section-slide
---

<div class="section-kicker">2. Intervalles de confiance</div>

# Intervalle pour une proportion

---
title: "Intervalle pour une proportion"
level: 3
---

# Intervalle pour une proportion

<div class="block-defn">
<div class="block-title">Remarque</div>

On a vu qu'un estimateur convergent pour la proportion $p$ d'individus présentant une caractéristique donnée est 
$\overline{X} = \frac{1}{n}Y$ où $Y\leadsto{\cal B}(n,p)$.<br>
Par le th. de DeMoivre--Laplace on peut approcher quand $n$ est grand, $Y$ par $Z\leadsto {\cal N}(np, \sqrt{np(1-p)})$.<br>
Donc on peut aussi approcher l'estimateur par une loi Normale

$$
\overline{X} \approx \frac{Z}{n} \leadsto 
{\cal N}\left(p, \frac{\sqrt{p(1-p)} }{\sqrt{n} }\right)
$$

</div>

---
title: "Intervalle pour une proportion"
level: 3
---

# Intervalle pour une proportion

<div class="block-defn">
<div class="block-title">Méthode de Wald</div>

On ramène donc le problème de l'intervalle de confiance pour $p$ au problème de trouver un intervalle de confiance pour l'espérance d'une loi normale dont on ne connaît pas non plus l'écart-type $\sigma = \frac{\sqrt{p(1-p)} }{\sqrt{n} }$.<br>
La méthode de Wald consiste à utiliser l'intervalle de confiance de l'espérance en approxiamnt l'écart--type $\sigma$ par son estimation ponctuelle corrigée

$$
\sigma \approx \hat{\sigma} = \frac{\sqrt{\hat{p}(1-\hat{p})} }{\sqrt{n-1} }
$$

</div>

---
title: "Intervalle pour une proportion"
level: 3
---

# Intervalle pour une proportion

<div class="block-defn">
<div class="block-title">Proposition</div>

On considère donc l'approximation  
$\overline{X} \leadsto{\cal N}(p, \hat{\sigma})$<br>
Donc $U = \frac{Y-p}{\hat{\sigma} }\leadsto{\cal N}(0, 1)$.<br>
Si on fixe un risque d'erreur de $\alpha$ et $t$ est tel que 

$$
P(-t\leq U\leq t)= 1-\alpha
$$

alors on obtient pour $p$ l'intervalle de fluctuation

$$
T_1 = \overline{X} - t\frac{\sqrt{\hat{p}(1-\hat{p})} }{\sqrt{n-1} } \mbox{ et } 
T_2 = \overline{X} + t\frac{\sqrt{\hat{p}(1-\hat{p})} }{\sqrt{n-1} }
$$

</div>

---
title: "Intervalle pour une proportion"
level: 3
---

# Intervalle pour une proportion

<div class="block-defn">
<div class="block-title">Concretement</div>

Pour estimer la proportion $p$ des individus dotés d'une propriété dans une population, on prend un échantillon de taille $n > 30$ sur lequel la propriété apparaît $k$ fois.<br>

- une estimation ponctuelle de $p$ est donnée par              $\hat{p} = \frac{k}{n}$
- un intervalle de confiance pour $p$ au niveau de confiance $1-\alpha$ est donné par             
$$
\left[\hat{p} - t\frac{\sqrt{\hat{p}(1-\hat{p})} }{\sqrt{n-1} } \ ; \             \hat{p} + t\frac{\sqrt{\hat{p}(1-\hat{p})} }{\sqrt{n-1} }             \right]
$$

</div>

---
title: "Tests"
level: 1
---

# Statistiques inférentielles

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Partie 2 : Statistiques inférentielles</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '3.'">
    <h3>3. Tests</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>

---
title: "Tests"
level: 3
---

# Tests

<div class="ppt-cols-equal">
<div>

</div>
<div>

</div>
</div>

---
title: "Introduction aux tests"
level: 2
class: section-slide
---

<div class="section-kicker">3. Tests</div>

# Introduction aux tests

---
title: "Test statistique"
level: 3
---

# Test statistique

<div class="block-defn">
<div class="block-title">Définition</div>

Un test statistique est une procédure qui permet de trancher entre deux <em>hypothèses</em> en se basant sur l'observation d'un échantillon, en quantifiant le <em>risque</em> associé à la décision prise.

</div>

\begin{exampleblock}
{Quelques exemples d'hypothèses} 

- La moyenne d'un caractère est égale à $m$ (donné)
- Deux caractères sont indépendants
- La loi mère du caractère $X$ est une loi normale
- La proportion cherchée est égale à $p$ (donné)

\end{exampleblock}

---
title: "Types de Tests"
level: 3
---

# Types de Tests

<div class="block-defn">
<div class="block-title">Définition</div>

- Tests <span class="text-red"><strong>paramétriques</strong></span> : on est dans la situation où la loi mère est de forme connue, mais au moins l'un de ses paramètres est inconnu : l'hypothèse porte alors sur la valeur de ce paramètre.
- Tests <span class="text-red"><strong>non paramétriques</strong></span> : on n'a besoin d'aucune supposition préalable : par exemple un test de normalité ou un test d'indépendance.

</div>

---
title: "Hypothèses ${\cal H"
level: 3
---

# Hypothèses ${\cal H

_0$et${\cal H}_1$}

<div class="block-defn">
<div class="block-title">Définition</div>

On note ${\cal H}_0$ et ${\cal H}_1$ les deux hypothèses qui s'affrontent dont une seule peut être vraie :

- ${\cal H}_0$ qui joue le rôle prépondérant est appelée <span class="text-red"><strong>hypothèse nulle</strong></span>
- ${\cal H}_1$  est appelée <span class="text-red"><strong>hypothèse alternative</strong></span>

La démarche du test s'effectue <span class="text-red"><strong>en considérant vraie l'hypothèse ${\cal H}_0$</strong></span>. C'est donc une <em>probabilité conditionnelle</em>.

</div>

---
title: "Hypothèses ${\cal H"
level: 3
---

# Hypothèses ${\cal H

_0$et${\cal H}_1$}

<div class="block-ex">
<div class="block-title">Exemples d'hypoythèses</div>

- Test sur la moyenne : ${\cal H}_0 : \mu = \mu_0$ contre ${\cal H}_1 : \mu \neq \mu_0$ ou bien ${\cal H}_1 : \mu > \mu_0$
- Test sur l'écart-type : ${\cal H}_0 : \sigma = \sigma_0$ contre ${\cal H}_1 : \sigma \neq \sigma_0$.
- Test d'indépendance : ${\cal H}_0$ : <<les deux variables $X$ et $Y$ sont indépendantes>> contre ${\cal H}_1$ : <<les deux variables $X$ et $Y$ ne sont pas indépendantes>>.

</div>

---
title: "Types de risque"
level: 3
---

# Types de risque

<div class="block-defn">
<div class="block-title">Définition</div>

La <span class="text-red"><strong>décision</strong></span> du test consiste à choisir entre entre ${\cal H}_0$ et ${\cal H}_1$. On peut avoir eu raison ou avoir eu tort.<br>
Le <span class="text-red"><strong>risque de première espèce</strong></span> est $\alpha$ défini par :

$$
P({\cal H}_1 \mbox{ décidée }| {\cal H}_0 \mbox{ vraie})  =  \alpha
$$

Le <span class="text-red"><strong>risque de seconde espèce</strong></span> est $\beta$, défini par :

$$
P({\cal H}_0 \mbox{ décidée }| {\cal H}_1 \mbox{ vraie})  =  \beta
$$

</div>

---
title: "Erreur de première espèce"
level: 3
---

# Erreur de première espèce

<div class="block-defn">
<div class="block-title">Définition</div>

Dans un test statistique, on commet une erreur de première espèce lorsqu'on décide <span class="text-red"><strong>à tort</strong></span> de choisr l'hypothèse alternative ${\cal H}_1$ alors que c'est l'hypothèse nulle ${\cal H}_0$ qui est vraie.<br>
Le réel $\alpha$ mesure la probabilité de faire ce type d'erreur : c'est le risque de première espèce.<br>
Un bon test permet de s'assurer que $\alpha$ est petit (typiquement 5% ou 1%).

</div>

---
title: "Erreur de seconde espèce"
level: 3
---

# Erreur de seconde espèce

<div class="block-defn">
<div class="block-title">Définition</div>

Dans un test statistique, on commet une erreur de deuxième espèce lorsqu'on décide <span class="text-red"><strong>à tort</strong></span> de garder l'hypothèse nulle ${\cal H}_0$ alors que c'est l'hypothèse alternative ${\cal H}_1$ qui est vraie.<br>
Le réel $\beta$ mesure la probabilité de faire ce type d'erreur : c'est le risque de deuxième espèce.<br>

</div>

<div class="block-defn">
<div class="block-title">Remarque</div>

Ce n'est pas possible de garder petites à la fois $\alpha$ et $\beta$. Au contraire plus $\alpha$ est petit, plus $\beta$ sera grand et inversement.

</div>

---
title: "Puissance d'un test"
level: 3
---

# Puissance d'un test

<div class="block-defn">
<div class="block-title">Définition</div>

La <span class="text-red"><strong>puissance</strong></span> d'un test statistique est $1-\beta$ c'est à dire la probabilité de rejeter <span class="text-red"><strong>à raison</strong></span> l'hypothèse nulle.

$$
1 - \beta = P({\cal H}_1 \mbox{ décidée }| {\cal H}_1 \mbox{ vraie})
$$

</div>

<div class="block-defn">
<div class="block-title">Remarque</div>

Généralement on va exiger d'un test que sa puissance est au moins égale à 80%.

</div>

---
title: "Variable de décision"
level: 3
---

# Variable de décision

<div class="block-defn">
<div class="block-title">Définition</div>

Une fois que l'on a choisi l'erreur de première espèce $\alpha$, un test est basé sur une variable aléatoire appelée <span class="text-red"><strong>variable de décision</strong></span>.
En général, en supposant ${\cal H}_0$ vraie, la loi de la variable de décision est bien connue et apporte l'information nécessaire pour savoir si l'hypothèse ${\cal H}_0$ doit être écartée.

</div>

---
title: "Zone de rejet"
level: 3
---

# Zone de rejet

<div class="block-defn">
<div class="block-title">Définition</div>

La <span class="text-red"><strong>région critique</strong></span> ou <span class="text-red"><strong>zone de rejet</strong></span> du test, qui dépend du risque de première espèce $\alpha$,  notée $W$, est l'ensemble des valeurs prises par la variable de décision qui conduisent à écarter ${\cal H}_0$ au profit de ${\cal H}_1$.<br>
La <span class="text-red"><strong>région d'acceptation</strong></span> est le complémentaire $\overline{W}$ de $W$

</div>

<div class="block-defn">
<div class="block-title">Remarque</div>

En général, si $X$ est la variable de décision, on a 

$$
P(X\in W | {\cal H}_0 \mbox{ vraie }) = \alpha
$$

</div>

---
title: "Test bilatéral et unilatéral"
level: 3
---

# Test bilatéral et unilatéral

<div class="block-defn">
<div class="block-title">Définition</div>

Un test est <span class="text-red"><strong>bilatéral</strong></span> lorsqu'il s'applique à la différence entre la valeur de la variable de décision et une valeur fixée, sans se soucier du sens de la différence. Dans ce cas la zone de rejet est symétrique.

Un test est <span class="text-red"><strong>unilatéral</strong></span> lorsque l'on souhaite comparer la valeur de la variable de décision avec une valeur de seuil. Dans ce cas la zone de rejet est d'un seul coté de la zone d'acceptation.

</div>

<div class="block-defn">
<div class="block-title">Remarque</div>

Les tests sur la moyenne en général sont bilatéraux alors que les tests d'indépendance (test du $\chi^2$) sont unilatéraux.

</div>

---
title: "Etapes d'une démarche de Test"
level: 3
---

# Etapes d'une démarche de Test

<div class="block-defn">
<div class="block-title"></div>

1. Choix des deux <span class="text-red"><strong>hypothèses</strong></span> ${\cal H}_0$ et  ${\cal H}_1$
2. Détermination de la <span class="text-red"><strong>variable de décision</strong></span> $X$
3. Calcul de la <span class="text-red"><strong>région critique</strong></span> $W$ en fonction de $\alpha$ (bilatéral ou unilatéral ?)
4. Calcul de la variable de décision <span class="text-red"><strong>observée</strong></span> sur l'échantillon $e$ : $\tilde{x} = X(e)$
5. Conclusion du test :              - Si $\tilde{x}\in W$ <span class="text-red"><strong>le test est significatif au niveau $\alpha$</strong></span> : il faut rejeter ${\cal H}_0$ et décider que ${\cal H}_1$ est vraie. Risque de se tromper : $\alpha$. - Si $\tilde{x}\notin W$ le test n'est pas significatif au niveau $\alpha$ : on conserve ${\cal H}_0$ par défaut. Risque de se tromper : $\beta$ (pas connu en général).

</div>

---
title: "Tests paramétriques"
level: 2
class: section-slide
---

<div class="section-kicker">3. Tests</div>

# Tests paramétriques

---
title: "Test d'espérance"
level: 3
---

# Test d'espérance

<div class="block-defn">
<div class="block-title">Loi normale avec écart-type connu</div>

Soit $X\leadsto{\cal N}(\mu, \sigma)$ avec $\sigma$ connu et $\mu$ à déterminer.

- Échantillon : $(x_1, x_2, \cdots, x_n)$, $n$ réalisations indépendantes de $X$ et $\hat{\mu}_n$ : espérance empirique.
- Hypothèses : ${\cal H}_0 : \mu = \mu_0$ et ${\cal H}_1 : \mu \neq \mu_0$
- Variable de décision : $Z = \frac{\overline{X}-\mu_0}{\sigma/\sqrt{n} }$.              ${\cal H}_0$ vérifiée $\Rightarrow Z\leadsto {\cal N}(0, 1)$
- Si $\alpha$ est le risque de première espèce alors la zone de rejet est $W = ]-\infty, -t]\cup[t, \infty[$ où $t$ est tel que              $P(|Z| \geq t) = \alpha$.
- Conclusion : si $|\frac{\hat{\mu}_n-\mu_0}{\sigma/\sqrt{n} }| \geq t$ alors le test est significatif : il faut rejeter ${\cal H}_0$ et décider que ${\cal H}_1$ est vraie.

</div>

---
title: "Test d'espérance"
level: 3
---

# Test d'espérance

<div class="block-defn">
<div class="block-title">Remarques</div>

1. Trouver le seuil critique $t$ se fait en résolvant $F(t) = 1 -\alpha/2$ où $F$ est la fonction de répartition d'une loi normale centrée rédiuite. Par exemple si $\alpha=0.05$ alors $t = 1.96$.
2. Si au lieu du test bilatéral, on fait un test unilatéral : ${\cal H}_0 : \mu = \mu_0$ et ${\cal H}_1 : \mu > \mu_0$, alors la zone de rejet est $W = [t, +\infty[$ où $P(Z>t)=\alpha$
3. La fonction R qui automatise ce test est `z.test` de la librairie `TeachingDemos`.

</div>

---
title: "Test de Student"
level: 3
---

# Test de Student

<div class="block-defn">
<div class="block-title">Loi normale avec écart-type non connu</div>

Soit $X\leadsto{\cal N}(\mu, \sigma)$ avec $\sigma$ non connu et $\mu$ à déterminer.

- Échantillon : $(x_1, x_2, \cdots, x_n)$, $n$ réalisations indépendantes de $X$ et $\hat{\mu}_n,\  \hat{\sigma}_n$ : espérance et ecart-type empiriques.
- Hypothèses : ${\cal H}_0 : \mu = \mu_0$ et ${\cal H}_1 : \mu \neq \mu_0$
- Variable de décision : $T_{n-1} = \frac{\overline{X}-\mu_0}{S/\sqrt{n} }$.              ${\cal H}_0$ vraie $\Rightarrow T_{n-1}\leadsto St(n-1)$
- Soit $\alpha$ fixé alors la zone de rejet est $W = ]-\infty, -t]\cup[t, \infty[$ où $t$ est tel que              $P(|T_{n-1}| \geq t) = \alpha$.
- Conclusion : si $|\frac{\hat{\mu}_n-\mu_0}{\hat{\sigma}_n/\sqrt{n} }| \geq t$ alors le test est significatif : il faut rejeter ${\cal H}_0$ et décider que ${\cal H}_1$ est vraie.

</div>

---
title: "Test pour la variance"
level: 3
---

# Test pour la variance

<div class="block-defn">
<div class="block-title">Loi normale avec espérance connue</div>

Soit $X\leadsto{\cal N}(\mu, \sigma)$ avec $\sigma^2$ à déterminer et $\mu$ connue.

- Échantillon : $(x_1, x_2, \cdots, x_n)$, $n$ réalisations indépendantes de $X$ et $\hat{\sigma}^2_n$ : variance empirique.
- Hypothèses : ${\cal H}_0 : \sigma^2 = \sigma^2_0$ et ${\cal H}_1 : \sigma^2 \neq \sigma^2_0$
- Variable de décision : $\chi^2 = \frac{nV}{\sigma^2_0}$.              ${\cal H}_0$ vraie $\Rightarrow \chi^2\leadsto \chi^2(n)$
- Soit $\alpha$ fixé alors la zone de rejet est $W = ]-\infty, t_1]\cup[t_2, \infty[$ où              $P(|\chi^2| \leq t_1) = \alpha/2$ et $P(|\chi^2| \geq t_2) = 1 - \alpha/2$
- Conclusion : si $\frac{n\hat{\sigma}^2_n}{\sigma^2_0}\notin ]t_1, t_2[$ alors le test est significatif : il faut rejeter ${\cal H}_0$ et décider que ${\cal H}_1$ est vraie.

</div>

---
title: "Tests non paramétriques"
level: 2
class: section-slide
---

<div class="section-kicker">3. Tests</div>

# Tests non paramétriques

---
title: "Test de normalité"
level: 3
---

# Test de normalité

<div class="block-defn">
<div class="block-title">Intérêt</div>

Les tests paramétriques vus plus haut supposent que la loi mère qui produit les données de l'échantillon est une loi normale.<br>
Dans la pratique, onne le sait pas.<br>
Il faut donc un test sur l'échantillon pour nous dire si on a le droit de supposer que la loi mère est une loi normale.

</div>

---
title: "Test de normalité"
level: 3
---

# Test de normalité

<div class="block-ex">
<div class="block-title"></div>

La fonction `qqnorm` trace les quantiles de l'échantillon, par rapport aux quantiles d'une loi normale de même moyenne et écart-type. <br>
Points alignés sur la diagonale $\Rightarrow$ distribution normale<br>
`x <- rnorm(500, 2, 1); qqnorm(x); qqline(x)`

</div>

<img src="/assets/QQplot.png" class="mx-auto max-h-72 rounded-lg" />

---
title: "Test de normalité"
level: 3
---

# Test de normalité

<div class="block-defn">
<div class="block-title">Test de Shapiro-Wilk</div>

Le test de Shapiro-Wilk est une procédure complexe qui permet de savoir s'il faut rejeter (ou pas) l'hypothèse 
$$
{\cal H}_0 : X \mbox{ suit une loi normale}
$$

Le résultat du test est une <span class="text-red"><strong>$p$-value</strong></span> : seulement si la $p$-value est inférieure à $\alpha$ alors le test est significatif et il faut rejeter ${\cal H}_0$.

</div>

<div class="block-ex">
<div class="block-title">Dans R</div>

`shapiro.test(X)
`

</div>

---
title: "Test d'indépendance"
level: 3
---

# Test d'indépendance

<div class="block-defn">
<div class="block-title">Couple de v.a.</div>

Soit le couple $(X,Y)$ de variables aléatoires examinées sur un échantillon de taille $n$ :

- soit $n_{ij}$ l'effectif du couple $(x_i, y_j)$
- soit $n_{i\bullet}$ l'effectif marginal de $(X = x_i)$, avec $i$ entre 1 et $k$
- soit $n_{\bullet j}$ l'effectif marginal de $(Y = y_j)$, avec $j$ entre 1 et $l$

S $X$ et $Y$ sont indépendantes alors pour tout $i$ et $j$

$$
n_{ij} = \frac{n_{i\bullet}n_{\bullet j} }{n}
$$

</div>

---
title: "Test d'indépendance"
level: 3
---

# Test d'indépendance

<div class="block-defn">
<div class="block-title">Test du Khi-deux</div>

- Hypothèses : ${\cal H}_0$ : $X$ et $Y$ sont indépendantes contre ${\cal H}_1$ : $X$ et $Y$ ne sont pas indépendantes ;
- On pose ${n'}_{ij} = \frac{ {n}_{i\bullet}n_{\bullet j} }{n}$ et              
$$
\Delta = \sum_{i=1}^k\sum_{j=1}^l \frac{(n_{ij}-n'_{ij})^2}{n'_{ij} }
$$
Alors $\Delta$ est la variable de décision et si ${\cal H}_0$ est vraie alors 
$$
\Delta\leadsto \chi^2((k-1)(l-1))
$$

</div>

---
title: "Test d'indépendance"
level: 3
---

# Test d'indépendance

<div class="block-defn">
<div class="block-title">Test du Khi-deux (suite)</div>

- soit $\alpha$ fixé, alors la zone de rejet est $W = [t, +\infty[$ où             
$$
P(\Delta \geq t) = \alpha
$$

- Si $\hat{\Delta} \geq t$ alors le test est significatif : il faut rejeter l'hypothèse d'indépendance. Sinon le test n'est pas significatif et on garde par défaut ${\cal H}_0$.

</div>

<div class="block-ex">
<div class="block-title">Dans R</div>

Si `mat` est le tableau des contingences, alors <br>
`chisq.test(mat)<br>
`
applique le test du $\chi^2$.

</div>

---
title: "Autres tests"
level: 3
---

# Autres tests

<div class="block-defn">
<div class="block-title"></div>

- Test d'adéquation : l'hypothèse concerne la loi mère de la population
- Test de comparaison d'échantillon : l'hypothèse consiste à affirmer que deux échantillon sproviennenet de la même population
- Test de proportion : l'hypothèse concerne la valeur $p_0$ de la proportion d'individus présentant une caractéristique.

</div>
