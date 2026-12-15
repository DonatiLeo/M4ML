---
theme: slidev-theme-mobileai
title: "Outils Mathématiques pour le Machine Learning — Outils probabilistes"
author: "Leombattista Donati"
class: cover-slide
hideInToc: true
---

# Outils Mathématiques pour le Machine Learning

<div class="cover-subtitle">Outils probabilistes</div>

<div class="cover-meta">
  <strong>Leombattista Donati</strong> · leo.donati@univ-cotedazur.fr<br>
  M1 MIAGE — DS4H — Université Côte d'Azur · 2026–2027
</div>

---
title: "Espace probabilisé"
level: 1
---

# Outils probabilistes

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Partie 1 : Outils probabilistes</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '1.'">
    <h3>1. Espace probabilisé</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>

---
title: "Espace probabilisé"
level: 3
---

# Espace probabilisé

<div class="ppt-cols-equal">
<div>

</div>
<div>

</div>
</div>

---
title: "Expérience aléatoire et événements"
level: 2
class: section-slide
---

<div class="section-kicker">1. Espace probabilisé</div>

# Expérience aléatoire et événements

---
title: "Expérience aléatoire"
level: 3
---

# Expérience aléatoire

<div class="block-defn">
<div class="block-title">Définition</div>

Une expérience est aléatoire si 

1. on ne peut pas prévoir à l'avance son résultat
2. si on la répète, le résultat peut être différent

</div>

<div class="block-defn">
<div class="block-title">Univers</div>

L'univers $\Omega$ (ou univers des possibles) est l'ensemble qui contient tous les résultats possibles $\omega$ de l'expérience aléatoire.

</div>

---
title: "Evénement"
level: 3
---

# Evénement

<div class="block-defn">
<div class="block-title">Définition</div>

Un <strong>événement</strong> $A$ est un ensemble de résultats d'un phénomène aléatoire : $A$ est un sous-ensemble de $\Omega$, c'est-à-dire
$A \subset \Omega$.

</div>

<div class="block-defn">
<div class="block-title">Types d'événements</div>

Un <strong>événement  élémentaire</strong> est composé d'un seul résultat possible : $A = \lbrace a \rbrace$ avec $a \in \Omega$. C'est un singleton.<br>
$\Omega$ est un événement, c'est <strong>l'événement certain</strong>. <br>
$\emptyset$ est un événement, c'est <strong>l'événement impossible</strong>.

</div>

---
title: "Opérations sur les événements"
level: 3
---

# Opérations sur les événements

Elles correspondent aux opérations usuelles sur les ensembles.

- $A$ <strong>n'est pas réalisé</strong> : c'est l'événement contraire de $A$, il est réalisé ssi l'événement $A$ n'est pas réalisé. Du point de vue de l'ensemble, c'est le complémentaire de A noté $\overline{A}$, c'est à dire $\Omega$ privé de tous les éléments de $A$ noté$\Omega - A$ ou encore $\Omega\setminus A$.
- <strong>$A$ ou $B$ est réalisé</strong> ssi l'un au moins des événements $A$ ou $B$ est réalisé.  C'est  l'union de $A$ et $B$, $A \cup B$, définie par $\lbrace x, x \in A \mbox{ ou } x \in B \rbrace$
- <strong>$A$ et $B$ sont réalisés</strong> ssi les deux événements $A$ et $B$ sont réalisés simultanément.  C'est  l'intersection de $A$ et $B$, $A \cap B$

---
title: "Tribu"
level: 3
---

# Tribu

<div class="block-defn">
<div class="block-title">Définition</div>

Soit $\cal C$ est un sous--ensemble de l'ensemble des parties de $\Omega$, ${\cal C} \subset {\cal P}(\Omega)$<br>
On dit que $\cal C$ est une <span class="text-red"><strong>tribu</strong></span> si elle satisfait aux trois axiomes :

1. $\forall A\in \cal C,\  \overline{A} \in \cal C$
2. $\Omega \in \cal C$
3. pour toute suite $(A_i)_{i\in \mathbb{N} }$ d'éléments de $\cal C$ on a : 
$$
\bigcup_{i\in \mathbb{N} } A_i \in \cal C
$$

</div>

---
title: "Propriétés"
level: 3
---

# Propriétés

<div class="block-prop">
<div class="block-title">Proposition</div>

Si $\cal C$ est une <span class="text-red"><strong>tribu</strong></span>, alors on peut en déduire

1. $\emptyset \in \cal C$
2. pour toute suite $(A_i)_{i\in \mathbb{N} }$ d'éléments de $\cal C$ on a : 
$$
\bigcap_{i\in \mathbb{N} } A_i \in \cal C
$$

</div>

---
title: "Espace probabilisable"
level: 3
---

# Espace probabilisable

<div class="block-defn">
<div class="block-title">Définition</div>

On appelle espace probabilisable le couple $(\Omega, \cal C)$ où $\cal C$ est une tribu de ${\cal P}(\Omega)$

</div>

---
title: "Expérience aléatoire et événements"
level: 3
---

# Expérience aléatoire et événements

<div class="block-defn">
<div class="block-title">Définition</div>

Soit $(\Omega, \cal C)$ un espace probabilisable ;

- deux événements $A, B\in \cal C$ sont <span class="text-red"><strong>incompatibles</strong></span> si $A$ et $B$ sont disjoints : 
$$
A \cap B = \emptyset
$$

- Une famille $(A_1, A_2, \ldots A_n)$ d'éléments de $\cal C$ forme un <span class="text-red"><strong>système complet d'événements</strong></span> s'ils forment une partition de $\Omega$  
$$
\left\{ \begin{array}{cccc}  \forall i,j \in [[1, n]] &  (i\neq j)  & \Rightarrow & A_i \cap A_j = \emptyset \\  \bigcup_{k=1}^n A_k & =  &   \Omega \end{array} \right.
$$

</div>

---
title: "Espace probabilisé"
level: 2
class: section-slide
---

<div class="section-kicker">1. Espace probabilisé</div>

# Espace probabilisé

---
title: "Probabilité"
level: 3
---

# Probabilité

Soit $(\Omega, \cal C)$ une tribu décrivant les résultats intéressants d'une expérience aléatoire.<br> 
On veut associer
à chaque événement $A\in\cal C$ un nombre entre $0$ et $1$ (ceci se fera sous la forme d'une fonction qui "mesure les chances que cet événement
survienne"), en respectant certaines règles :

1. L'événement certain doit avoir une chance de $1$ (= 100%).
2. L'événement impossible doit avoir une chance de $0$.
3. Si $A$ et $B$ sont deux événements disjoints, c'est-à-dire $A \cap B= \emptyset$, alors la chance que $A$ arrive ou que $B$ arrive est la somme de leurs chances respectives.

---
title: "Définition d'une probabilité"
level: 3
---

# Définition d'une probabilité

<div class="block-defn">
<div class="block-title">Définition</div>

On appelle <span class="text-red"><strong>probabilité</strong></span> sur  $(\Omega, \cal C)$, (ou loi de probabilité) une application $P: {\cal C} \rightarrow \lbrack 0,1 \rbrack$ telle que :

1. $P(\Omega) = 1$.
2. Pour toute suite $(A_k)_{k\in\mathbb{N} }$ d'événements <span class="text-red"><strong>incompatibles</strong></span> de $\cal C$, on a  
$$
P (\bigcup_ {k\in\mathbb{N} } A_k) = \sum_{k\in\mathbb{N} }P(A_k)
$$

On dit que le triplet $(\Omega, {\cal C}, P)$ est un <span class="text-red"><strong>espace probabilisé</strong></span>.

</div>

---
title: "Propriétés"
level: 3
---

# Propriétés

<div class="block-prop">
<div class="block-title">Proposition</div>

1. $P(\emptyset)=0$
2. $P(\overline{A}) = 1 - P(A)$
3. Si $A \subset B$, alors : $P(A) \leq P(B)$
4. $P(A\cup B) = P(A) + P(B) - P(A \cap B)$.
5. Théorème des probabilités totales : si $B_k$ est un système complet d'événements, alors 
$$
\forall A\in {\cal C}, \ P(A) = \sum_k P(A\cap B_k)
$$

</div>

---
title: "Espace probabilisé"
level: 3
---

# Espace probabilisé

<div class="block-defn">
<div class="block-title">Remarques</div>

- $P(A)=0$ n'implique par forcément que $A = \emptyset$. Autrement dire ne pas confondre un événement de probabilité nulle et un événement impossible. Cette différence est importante dans le cas des variables aléatoires continues. On dira que $A$ est presque impossible.
- De même $P(A) = 1$ n'implique pas forcément que $A = \Omega$. On dira que $A$ est presque certain.

</div>

---
title: "Probabilité conditionnelle"
level: 2
class: section-slide
---

<div class="section-kicker">1. Espace probabilisé</div>

# Probabilité conditionnelle

---
title: "Probabilité conditionnelle"
level: 3
---

# Probabilité conditionnelle

<div class="block-defn">
<div class="block-title">Définition</div>

Si $B$ est un événement de probabilité non nulle, la   <strong>probabilité
conditionnelle</strong> de $A$ sachant $B$,
notée $P(A|B)$ ou $P_B(A)$, est la probabilité de réalisation de $A$ sous la
condition que l'événement $B$ soit réalisé. 

$$
P(A|B)=\frac{P(A \cap B)}{P(B)}
$$

</div>

---
title: "Propriétés"
level: 3
---

# Propriétés

- La règle de multiplication : $P(A \cap B)= P(A|B)\times P(B)$, qui  peut se généraliser à une intersection de plus de deux événements. On a aussi : $P(A \cap B)= P(B|A)\times P(A)$.
- En utilisant les deux égalités ci-dessus, on obtient la <span class="text-red"><strong>première formule de Bayes</strong></span> 
$$
P(A|B) = P(B|A) \times \frac{P(A)}{P(B)}
$$

- Si  $A$ et $B$ incompatibles, alors $P(A|B) = 0$.
- Soit $B$ un événement fixé et tel que $P(B)\neq 0$. Alors l'application  $P_B : A \subset \Omega \mapsto  P_B(A)=P(A|B)$  définit  une probabilité sur $\Omega$. On obtient en particulier : $P_B(\overline{A})=1-P_B(A)$.

---
title: "Formule de Bayes"
level: 3
---

# Formule de Bayes

<div class="block-defn">
<div class="block-title">$(B_k)_{k=1\ldots n}$ est un système complet d'événements</div>

On peut écrire le <span class="text-red"><strong>théorème des propriétés totales</strong></span>  :

$$
\forall A\in {\cal C}, \ P(A) = \sum_{k=1}^n P(A| B_k)P(B_k)
$$

</div>

<div class="block-defn">
<div class="block-title">Seconde formule de Bayes</div>

$$
\forall A\in {\cal C},\forall i\in [[1,n]]\ P(B_i|A) = \frac{P(A|B_i)P(B_i)}{\sum_{k=1}^n P(A| B_k)P(B_k)}
$$

</div>

---
title: "Indépendance de deux événements"
level: 2
class: section-slide
---

<div class="section-kicker">1. Espace probabilisé</div>

# Indépendance de deux événements

---
title: "Indépendance de deux événements"
level: 3
---

# Indépendance de deux événements

<div class="block-defn">
<div class="block-title">Définition</div>

On dit que $A$ est <span class="text-red"><strong>indépendant</strong></span> de  $B$ si

$$
P(A | B) = P(A)
$$

Autrement dit, le fait que l'événement $B$ ait eu lieu ne change pas les chances de réalisation de $A$.

</div>

<div class="block-prop">
<div class="block-title">Proposition</div>

1. si $A$ est indépendant de $B$ alors $B$ est indépendant de $A$
2. $A$ et $B$ sont indépendants si et seulement si  
$$
P(A \cap B) = P(A)P(B)
$$

</div>

---
title: "Variables aléatoires discrètes"
level: 1
---

# Outils probabilistes

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Partie 1 : Outils probabilistes</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '2.'">
    <h3>2. Variables aléatoires discrètes</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>

---
title: "Variables aléatoires discrètes"
level: 3
---

# Variables aléatoires discrètes

<div class="ppt-cols-equal">
<div>

</div>
<div>

</div>
</div>

---
title: "Définitions"
level: 2
class: section-slide
---

<div class="section-kicker">2. Variables aléatoires discrètes</div>

# Définitions

---
title: "Principe des variables aléatoires"
level: 3
---

# Principe des variables aléatoires

<div class="block-defn">
<div class="block-title"></div>

On considère un espace probabilisé $(\Omega, {\cal C}, P)$ et une application 

$$
X : \Omega \rightarrow E
$$

On souhaite transporter la loi de probabilité de $\Omega$ sur $E$ via $X$ en donnant à 
$
P(X = t)
$
le sens de <span class="text-red"><strong>la probabilité que l'application $X$ prenne la valeur $t\in E$</strong></span> en posant 

$$
P(X=t) = P(X^{-1}(\{t\}))
$$

Mais alors il faut que $X^{-1}(\{t\}) \in\cal C$

</div>

---
title: "Application mesurable"
level: 3
---

# Application mesurable

<div class="block-defn">
<div class="block-title">Définition</div>

Soit $(\Omega, {\cal C}, P)$ un espace probabilisé et $(E, \cal T)$ un espace probabilisable (muni d'une tribu $\cal T$).<br>
Une fonction $X : \Omega \rightarrow E$ est <span class="text-red"><strong>fonction mesurable</strong></span> si et seulement si 

$$
\forall A \in {\cal T}, \ f^{-1}(A)\in \cal C
$$

</div>

En général on prend $E = \mathbb{R}$ ou $E = \mathbb{R}^n$ ce qui donne les variables aléatoires réelles ou les vecteurs de variables aléatoires réelles.

---
title: "Tribu borellienne"
level: 3
---

# Tribu borellienne

<div class="block-defn">
<div class="block-title">Définition</div>

Lorsque $E = \mathbb{R}$ on utilise comme tribu, celle engendrée par les intervalles de $\mathbb{R}$ (fermés, ouverts  ou demi-ouverts).<br>
Cette tribu s'appelle <span class="text-red"><strong>tribu boréllienne</strong></span> et est notée $\cal B$.

</div>

<div class="block-defn">
<div class="block-title">Remarque</div>

$\cal B$ ne contient pas que des intervalles car le complémentaire (dans $\mathbb{R}$) d'un intervalle n'est pas un intervalle, et l'union de deux intervalles n'est pas un intervalle.

</div>

---
title: "Variable aléatoire"
level: 3
---

# Variable aléatoire

<div class="block-defn">
<div class="block-title">Définition</div>

Soit $(\Omega, {\cal C}, P)$ un espace probabilisé, l'application 

$$
X : \Omega \rightarrow \mathbb{R}
$$

est une <span class="text-red"><strong>variable aléatoire</strong></span> si et seulement si $X: (\Omega, {\cal C}) \longrightarrow (\mathbb{R}, {\cal B})$ est une fonction mesurable.<br>
On définit alors, pour tout $B\in {\cal B}$, la probabilité

$$
P_X(B) = P(X \in B) = P(X^{-1}(B))
$$

Alors $(\mathbb{R}, {\cal B}, P_X)$ est un espace probabilisé.

</div>

---
title: "Variable aléatoire discrète"
level: 3
---

# Variable aléatoire discrète

<div class="block-defn">
<div class="block-title">Définition</div>

Si $X : \Omega \rightarrow \mathbb{R}$ prend un nombre fini ou dénombrable de valeurs différentes $\{x_1, x_2, \ldots, x_n , \ldots\}$, on dit que $X$ est une <span class="text-red"><strong>variable aléatoire discrète</strong></span>.<br>
Alors la loi $P_X$ est donnée par les <span class="text-red"><strong>poids</strong></span> 

$$
p_i = P(X = x_i), \ i =1, 2,  \ldots
$$

</div>

---
title: "Etude sur un exemple"
level: 3
---

# Etude sur un exemple

On lance deux pièces de monnaie, en considérant que Pile vaut $1$ et
Face vaut $0$.<br>
L'univers est $\Omega=\{(P,P),(P,F),(F,P),(F,F)\}$. Les valeurs correspondantes sont $\{0,1,2\}$. Soit la fonction $X: \Omega \rightarrow \mathbb{R}$ définie par $(P,P) \mapsto 2$, $(P,F) \mapsto 1$, $(F,P) \mapsto 1$ et $(F,F) \mapsto 0$. <br>
Soit $A$ l'événement "on obtient $1$". <br> Alors $A = (X = 1) = \{(F,P), (P,F)\}$<br>
Sa probabilité est $P(A)=P(X=1)=\frac{2}{4}=0.5$. 

Loi de $X$<br>

| $k$ | $0$ | $1$ | $2$ |
| --- | --- | --- | --- |
| $P(X=k)$ | $1/4$ | $1/2$ | $1/4$ |

On peut la représenter par un diagramme en bâtons.

---
title: "Fonction de répartition"
level: 2
class: section-slide
---

<div class="section-kicker">2. Variables aléatoires discrètes</div>

# Fonction de répartition

---
title: "Fonction de répartition"
level: 3
---

# Fonction de répartition

<div class="block-defn">
<div class="block-title">Définition</div>

La <span class="text-red"><strong>fonction de répartition</strong></span> de la variable aléatoire
$X$ est la fonction $F : \mathbb{R}  \longrightarrow  \left[0,1\right]$, qui à $x$ associe $F(x)=P(X < x)$.

</div>

Calculer $F(x)$ revient à calculer la probabilité de  l'événement
'obtenir une valeur de $X$ inférieure à $x$'.

<div class="block-ex">
<div class="block-title">Exemple</div>

Reprendre l'exemple précédent portant sur le lancer de deux pièces
de monnaie et calculer $F(x)$ .

</div>

---
title: "Propriétés"
level: 3
---

# Propriétés

<div class="block-prop">
<div class="block-title">Proposition</div>

- $F$ est croissante et en escalier
- $F(x)=0$ si $x$ est  inférieur à la plus petite valeur que peut prendre $X$
- $F(x)=1$ si $x$ est supérieur ou égal à la plus grande valeur que peut prendre $X$.
- $F$ permet de calculer la probabilité d'une valeur comprise entre deux nombres $a$ et $b$ avec $a \leq b$ :  $P(a \leq X < b)=F(b)-F(a)$

</div>

---
title: "Indépendance de deux variables aléatoires"
level: 3
---

# Indépendance de deux variables aléatoires

Soient $X$ et $Y$ deux variables aléatoires réelles définies sur le même espace probabilisé $(\Omega, {\cal C}, P)$.<br>
Alors le couple $(X,Y)$ est une application mesurable de $(\Omega, {\cal C}, P)$ dans $\mathbb{R}^2$ muni de sa tribu boréllienne.

<div class="block-defn">
<div class="block-title">Définition</div>

Les variables aléatoires $X$ et $Y$ sont indépendantes si pour tout couple de boréliens $B_1$ et $B_2$ on a :

$$
P( (X,Y) \in B_1 \times B_2) = 
P(X\in B_1)\cdot  P(Y\in B_2)
$$

</div>

---
title: "Espérance et Variance"
level: 2
class: section-slide
---

<div class="section-kicker">2. Variables aléatoires discrètes</div>

# Espérance et Variance

---
title: "Espérance"
level: 3
---

# Espérance

<div class="block-defn">
<div class="block-title">Définition</div>

L'<span class="text-red"><strong>espérance</strong></span> de la variable aléatoire $X$ est le nombre réel : 

$$
E(X)=\sum_{i=1}^ {n}x_i P(X=x_i) =p_1x_1+\cdots + p_nx_n
$$

où $p_i = P(X=x_i)$ est la probabilité que $X$ prenne la valeur $x_i$.

</div>

<div class="block-ex">
<div class="block-title">Exemple</div>

Reprendre l'exemple précédent portant sur le lancer de deux pièces
de monnaie et calculer $E(X)$.

</div>

---
title: "Propriétés de l'espérance"
level: 3
---

# Propriétés de l'espérance

<div class="block-prop">
<div class="block-title">Proposition</div>

Si $a$ et $b$ sont deux réels

- $E(X+Y)=E(X)+E(Y)$
- $E(aX+b)=aE(X)+b$
- Si $X$ et $Y$ sont indépendantes, alors $E(XY) = E(X)E(Y)$

</div>

---
title: "Variance"
level: 3
---

# Variance

<div class="block-defn">
<div class="block-title">Définition</div>

La <span class="text-red"><strong>variance</strong></span> de la variable aléatoire $X$ est le nombre réel positif : 

$$
\text{Var}(X)=\sum_{i=1}^ {n}p_i (x_i - E(X))^2
$$

L'<span class="text-red"><strong>écart-type</strong></span> de la variable aléatoire $X$ est le réel positif :

$$
\sigma(X)=\sqrt{\text{Var}(X)}
$$

</div>

<div class="block-ex">
<div class="block-title">Exemple</div>

Calculer $Var(X)$ et $\sigma(X)$ dans l'exemple.

</div>

---
title: "Propriétés de la variance"
level: 3
---

# Propriétés de la variance

<div class="block-prop">
<div class="block-title">Proposition</div>

- $Var(aX+b)=a^2 Var(X)$
- $Var(X) = E(X^2) - (E(X))^2$ (Formule de <span class="text-red"><strong>König--Huygens</strong></span>)
- $\sigma(aX+b) = |a| \sigma(X)$
- Si $X$ et $Y$ sont indépendantes, alors $Var(X+Y)=Var(X)+Var(Y)$
- <span class="text-red"><strong>Inégalité de Bienaymé-Tchebyshev</strong></span> : $\forall k > 0$  
$$
P(|X-E(X)| > k\sigma(X)) \leq \frac{1}{k^2}
$$

</div>

---
title: "Covariance"
level: 3
---

# Covariance

<div class="block-defn">
<div class="block-title">Définition</div>

Si $X$ et $Y$ sont deux variables aléatoires réelles, la <span class="text-red"><strong>covariance</strong></span> de $X$ et $Y$ est :

$$
cov(X,Y) = E(XY) - E(X)E(Y)
$$

</div>

<div class="block-prop">
<div class="block-title">Proposition</div>

En général on a 

$$
Var(X + Y) = Var(X) + var(Y) + 2cov(X,Y)
$$

Et d'autre part si $X$ et $Y$ sont indépendantes alors $cov(X,Y) = 0$.

</div>

---
title: "Moments"
level: 3
---

# Moments

<div class="block-defn">
<div class="block-title">Définition</div>

Si  $m = E(X)$ on appelle moment centré d'ordre $k\in\mathbb{N}$

$$
\mu_k = E((X-m)^k)
$$

On a $\mu_1 = 0$ et $\mu_2 = Var(X)$.

</div>

<div class="block-defn">
<div class="block-title">Remarque</div>

Les moments $\mu_3$ et $\mu_4$ sont utilisés pour caractériser la forme de la distribution, via 

1. le coefficient d'asymétrie (<em>skewness</em>) : $\gamma_1 = \mu_3/\sigma^3$
2. le coefficient d'aplatissement (<em>kurtosis</em>) : $\gamma_2 = \mu_4/\sigma^4$

</div>

---
title: "Lois discrètes usuelles"
level: 2
class: section-slide
---

<div class="section-kicker">2. Variables aléatoires discrètes</div>

# Lois discrètes usuelles

---
title: "Lois discrètes uselles"
level: 3
---

# Lois discrètes uselles

- Loi discrète uniforme
- Loi de Bernoulli
- Loi Binomiale
- Loi Géométrique
- Loi Hypergéométrique
- Loi de Poisson

---
title: "Loi discrète uniforme"
level: 3
---

# Loi discrète uniforme

<div class="block-defn">
<div class="block-title">Définition</div>

La variable aléatoire $X$ suit une <span class="text-red"><strong>loi discrète uniforme</strong></span> si $X$ prend les valeurs $\{x_1, x_2, \ldots x_n\}$ avec la même probabilité

$$
P(X=x_k) = \frac{1}{n}
$$

</div>

<div class="block-prop">
<div class="block-title">Proposition</div>

1. En général $E(X) = \frac{1}{n}\sum_{k=1}^n x_k$
2. Si $X$ prend les valeurs ${1,2, 3, \ldots, n}$ alors<br> $E(X)=\frac{n+1}{2}$ et $Var(X)=\frac{n^2-1}{12}$

</div>

---
title: "Loi de Bernoulli"
level: 3
---

# Loi de Bernoulli

<div class="block-defn">
<div class="block-title">Définition</div>

La variable aléatoire $X$ suit une <span class="text-red"><strong>loi de Bernoulli</strong></span> de paramètre $p$ si $X$ prend deux valeurs $1$ (succès) et $0$ (échec) avec les probabilités $p$ et $(1-p)$

$$
P(X=1) = p \mbox{ et } P(X=0) = 1-p
$$

</div>

<div class="block-prop">
<div class="block-title">Proposition</div>

1. $E(X)=p$
2. $Var(X)=p(1-p)$

</div>

---
title: "Loi binomiale"
level: 3
---

# Loi binomiale

On répète $n$ fois une expérience de Bernoulli de manière indépendante. 
Soit $X$ la v.a. qui compte le nombre de succès au cours des $n$ expériences. Sa loi de probabilité est la <span class="text-red"><strong>loi binomiale</strong></span>, de paramètres $n$ et $p$, notée ${\cal{B} }(n;p)$ et on écrira <span class="text-red"><strong>$X \hookrightarrow {\cal{B} }(n;p)$</strong></span>

<div class="block-prop">
<div class="block-title">Proposition</div>

La probabilité d'obtenir exactement $k$ succès ($0\leq k\leq n$)  est 

$$
P(X=k)= {n \choose k} p^k (1-p) ^{n-k}
$$

$E(X)=np$, $Var(X)=np(1-p)$ et $\sigma(X)=\sqrt{np(1-p)}$

</div>

---
title: "Loi géométrique"
level: 3
---

# Loi géométrique

On répète de manière indépendante une expérience de Bernoulli de paramètre $p$ jusqu'à obtenir un succès. 
Soit $X$ la v.a. qui compte le nombre d'essais nécessaires pour avoir le premier succès. 
On dit que $X$ suit une <span class="text-red"><strong>loi géométrique</strong></span> de paramètres $p$, notée <span class="text-red"><strong>${\cal{G} }(p)$</strong></span>.

<div class="block-prop">
<div class="block-title">Proposition</div>

Si $X  \hookrightarrow{\cal{G} }(p)$, la probabilité d'obtenir le premier succès au $k$--ème coup ($k\in \mathbb{N}^*$)  est 

$$
P(X=k)= p(1-p)^{k-1}
$$

On a :
$E(X)=1/p$ et $Var(X)=(1-p)/p^2$

</div>

---
title: "Loi hypergéométrique"
level: 3
---

# Loi hypergéométrique

Une urne contient $N$ billes, dont $K$  blanches et $N-K$ noires. On fait <strong>$n$ tirages sans remise</strong> successifs indépendants avec $n \leq K\leq N$. <br>
La v.a. $X$ qui compte le nombre de billes blanches parmi les $n$ billes (sans remise et sans ordre) suit une <span class="text-red"><strong>loi hypergéométrique</strong></span> de paramètres $N$ (taille de la population), $K$ (taille de la sous-population ciblée), $n$ (taille de l'échantillon), notée <span class="text-red"><strong>${\cal{H} }(N, K, n)$</strong></span>

<div class="block-prop">
<div class="block-title">Proposition</div>

Si $X \hookrightarrow {\cal{H} }(N, K, n)$, alors pour $k \in \{0, 1, \ldots, n\}$, on a :

$$
P(X=k)=\frac{ {K\choose k}{N-K\choose n-k} }{ {N\choose n} }
$$

</div>

---
title: "Lois discrètes usuelles"
level: 3
---

# Lois discrètes usuelles

<div class="block-prop">
<div class="block-title">Proposition</div>

Si $X \hookrightarrow {\cal{H} }(N, K, n)$ alors

$$
E(X) = \frac{nK}{N} \mbox{ et } Var(X) = \frac{N-n}{N-1}\frac{nK}{N}\frac{N-K}{N}
$$

</div>

En posant $p=K/N$ on voit que l'espérance est la même que pour la loi binomiale ${\cal B}(n,p)$ mais que la variance est plus grande d'un facteur $\frac{N-n}{N-1}$.

---
title: "Loi de Poisson"
level: 3
---

# Loi de Poisson

Si on étudie un phénomène qui se produit de manière aléatoire, mais dont la fréquence $\lambda$ est connue, alors la variable aléatoire $X$ qui compte le nombre d'occurrences du phénomène en un temps donné suit une <span class="text-red"><strong>loi de Poisson</strong></span> de paramètre $\lambda$, notée <span class="text-red"><strong>${\cal{P} }(\lambda)$</strong></span>.

<div class="block-defn">
<div class="block-title">Définition</div>

Si $X \hookrightarrow {\cal{P} }(\lambda)$, alors pour $k \in \mathbb{N}$, on a :

$$
P(X=k)=\frac{\lambda ^k}{k!} e^{-\lambda}
$$

</div>

---
title: "Propriétés de la Loi de Poisson"
level: 3
---

# Propriétés de la Loi de Poisson

<div class="block-prop">
<div class="block-title">Proposition</div>

Si $X \hookrightarrow {\cal{P} }(\lambda)$, alors

$$
E(X) =\lambda \mbox{ et } Var(X) = \lambda
$$

</div>

---
title: "Approximation de la loi Binomiale"
level: 3
---

# Approximation de la loi Binomiale

<div class="block-prop">
<div class="block-title">Proposition</div>

Pour $n \geq 30$ et $np < 5$, la loi binomiale ${\cal{B} }(n;p)$ est bien approchée par la loi de Poisson avec $\lambda=np$.

</div>

---
title: "Variables aléatoires continues"
level: 1
---

# Outils probabilistes

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Partie 1 : Outils probabilistes</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '3.'">
    <h3>3. Variables aléatoires continues</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>

---
title: "Densité de probabilité"
level: 2
class: section-slide
---

<div class="section-kicker">3. Variables aléatoires continues</div>

# Densité de probabilité

---
title: "Densité de probabilité"
level: 3
---

# Densité de probabilité

<div class="ppt-cols-equal">
<div>

</div>
<div>

</div>
</div>

---
title: "Densité de probabilité"
level: 3
---

# Densité de probabilité

<div class="block-defn">
<div class="block-title">Définition</div>

Une variable aléatoire continue $X$ est toujours associée à une fonction réelle $f_X$ appelée <span class="text-red"><strong>densité de probabilité</strong></span> de $X$ et qui vérifie :

- $\forall x \in \mathbb{R}, f_X(x) \geq 0$
- $\int_{- \infty}^{+ \infty} f_X(x)dx=1$

Pour une v.a. continue $X$, de densité $f_X$, <span class="text-red"><strong> la loi de probabilité</strong></span> est donnée par la 
formule intégrale:

$$
P(a \leq X \leq b)= \int_a^ b f_X(x)dx
$$

</div>

---
title: "Densité de probabilité"
level: 3
---

# Densité de probabilité

La probabilité $P(a \leq X \leq b)$ est l'aire sous la courbe entre $a$ et $b$. 

<img src="/assets/tikz_1.png" class="mx-auto max-h-64 rounded-lg" />

Par les propriétés de l'intégrale, on a :

$$
P(a \leq X \leq b) = P(a < X \leq b) = P(a \leq X < b) = P(a < X < b)
$$

Plus généralement, toute fonction $f$ continue sur $\mathbb{R}$ sauf en un nombre fini de points, positive et vérifiant que $\int_{- \infty}^{+ \infty}f(x)dx =1$  peut être considérée comme une densité de probabilité.

---
title: "Fonction de répartition et quantile"
level: 2
class: section-slide
---

<div class="section-kicker">3. Variables aléatoires continues</div>

# Fonction de répartition et quantile

---
title: "Fonction de répartition"
level: 3
---

# Fonction de répartition

<div class="block-defn">
<div class="block-title">Définition</div>

La <span class="text-red"><strong>fonction de répartition</strong></span> de la variable aléatoire continue $X$ est la fonction $F_X$ définie par :

$$
\begin{aligned}
F_X: \mathbb{R} & \longrightarrow & \left[0,1\right]\\
x  & \mapsto & F(x)=P(X \leq x) = \int_{-\infty}^x f_X(t)dt
\end{aligned}
$$

</div>

La fonction $F_X(x)$ revient à calculer la probabilité de  l'événement
d'obtenir une valeur de $X$ inférieure  à $x$.

---
title: "Fonction de répartition et quantile"
level: 3
---

# Fonction de répartition et quantile

<div class="block-prop">
<div class="block-title">Proposition</div>

- $F_X: \mathbb{R}\rightarrow [0, 1]$ est croissante.
- $F_X$ est continue sur $\mathbb{R}$ contrairement au cas discret.
- Si $f_X$ est continue alors $F_X$ est dérivable et $F_X'(x) = f_X(x)$.
- Pour tous réels $a \leq b$ : $P(a \leq X < b)=F_X(b)-F_X(a)$.

</div>

---
title: "Fonction quantile"
level: 3
---

# Fonction quantile

<div class="block-defn">
<div class="block-title">Définition</div>

La <span class="text-red"><strong>fonction quantile</strong></span> associée à la variable aléatoire continue $X$ est la fonction $Q_X$ définie pour $p\in [0, 1]$  telle que

$$
Q_X(p) = \inf\{x\in\mathbb{R},\ F_X(x) \geq p\}
$$

Dans le cas où $F_X$ est strictement croissante, $Q_X$ est la réciproque de $F_X$ :

$$
Q_X(p) = x \Leftrightarrow F_X(x) = p
$$

</div>

La fonction quantile est la fonction qui permet de calculer la médiane, les quartiles et les déciles :
$
Me = Q_X(\frac{1}{2})
$

---
title: "Espérance, variance, moments"
level: 2
class: section-slide
---

<div class="section-kicker">3. Variables aléatoires continues</div>

# Espérance, variance, moments

---
title: "Espérance et variance"
level: 3
---

# Espérance et variance

L'espérance $E(X)$ et la variance $\text{Var}(X)$ d'une variable aléatoire continue $X$ sont définies par des intégrales (et non plus par des sommes comme pour le cas discret); ce sont des intégrales généralisées, ce qui signifie que leurs bornes peuvent être $- \infty$ et $+ \infty$. 
<div class="block-defn">
<div class="block-title">Définition</div>

$E(X)=\int_{-\infty}^{+\infty} xf_X(x)dx$<br> 
$\text{Var}(X)= E(X ^2)- E(X)^2 = \int_{-\infty}^{+\infty} x^2f_X(x)dx - E(X)^2.$

</div>

La définition de l'écart-type, elle, ne change pas : $\sigma(X)=\sqrt{\text{Var}(X)}$.

---
title: "Linéarité"
level: 3
---

# Linéarité

<div class="block-prop">
<div class="block-title">Proposition</div>

Si $X,Y$ sont deux v.a. et $\alpha,\beta \in\mathbb{R}$, on a :   

$$
\begin{aligned}
&E(\alpha X + \beta)=\alpha E(X)+\beta, \quad \text{Var}(\alpha X + \beta)=\alpha^2 \text{Var}(X), \\
&E(X+Y)=E(X)+E(Y), \quad \sigma(\alpha X + \beta)= |\alpha|\cdot \sigma(X)
\end{aligned}
$$

Si, de plus $X,Y$ sont <span class="text-red"><strong>indépendantes</strong></span> alors 
$$
\text{Var}(X+Y)=\text{Var}(X)+\text{Var}(Y).
$$

</div>

---
title: "Centrage et réduction"
level: 3
---

# Centrage et réduction

<div class="block-prop">
<div class="block-title">Proposition</div>

Si $X$ est une variable aléatoire d'espérance $\mu$ et d'écart-type $\sigma$, alors on dit que 

- $Y = X - \mu$ est <span class="text-red"><strong>centrée</strong></span> car son espérance est 0;
- $Y = \frac{1}{\sigma}X$ est <span class="text-red"><strong>réduite</strong></span> car son écart-type est 1;
- $Y = \frac{X-\mu}{\sigma}$ est <span class="text-red"><strong>centrée-réduite</strong></span>

</div>

---
title: "Moment d'une Variable aléatoire"
level: 3
---

# Moment d'une Variable aléatoire

<div class="block-defn">
<div class="block-title">Définition</div>

On appelle <span class="text-red"><strong>moment</strong></span> d'ordre $k$ de la variable aléatoire $X$ le réel (s'il existe)

$$
M_k(X) = \mathbb{E}(X^k) = \int_{-\infty}^{\infty} x^k f_X(x) dx
$$

Le <span class="text-red"><strong>moment centré</strong></span> d'ordre $k$ est le moment du centrage de $X$. Si on note $\mu = \mathbb{E}(X)$

$$
\mu_k(X) = M_k(X-\mu) = \mathbb{E}((X-\mu)^k) = \int_{-\infty}^{\infty} (x-\mu)^k f_X(x) dx
$$

</div>

---
title: "Espérance, variance, moments"
level: 3
---

# Espérance, variance, moments

<div class="block-prop">
<div class="block-title">Proposition</div>

1. $M_0(X) = 1,\ M_1(X) = \mathbb{E}(X),\ M_2(X) = \mathbb{E}(X)^2 + \text{Var}(X)$
2. $\mu_0(X) = 1,\ \mu_1(X) = 0,\ \mu_2(X) = \text{Var}(X)$,
3. $\frac{\mu_3(X)}{\sigma^3(X)}$ s'appelle <span class="text-red"><strong>coefficient d'asymmétrie</strong></span> ou <span class="text-red"><strong>skewness</strong></span>,
4. $\frac{\mu_4(X)}{\sigma^4(X)}$ s'appelle <span class="text-red"><strong>kurtosis</strong></span> et mesure l’aplatissement de la distribution à l'infini (vaut 3 pour une distribution normale)
5. Si la densité de $X$ est une fonction paire, alors tous les moments centrés d'ordre impair sont nuls.

</div>

---
title: "Fonction d'une VA"
level: 2
class: section-slide
---

<div class="section-kicker">3. Variables aléatoires continues</div>

# Fonction d'une VA

---
title: "Fonction d'une variable aléatoire"
level: 3
---

# Fonction d'une variable aléatoire

<div class="block-defn">
<div class="block-title">Définition</div>

Si $X$ est une variable aléatoire réelle, et $g$ une fonction réelle mesurable, alors $Y = g(X)$ est aussi une variable réelle définie par 

$$
F_Y(y) = P(Y \leq y) = P(g(X) \leq y)
$$

Si $g$ est strictement croissante alors la fonction de répartition de $Y$ est pour $y = g(x)$

$$
F_Y(y) = P( X \leq g^{-1}(y)) = F_X(g^{-1}(y))
$$

</div>

---
title: "Densité de g(X)"
level: 3
---

# Densité de g(X)

<div class="block-prop">
<div class="block-title">Proposition</div>

Lorsque $f_X$ est continue et $g$ est dérivable, alors la densité $f_Y$ de $Y$ s'obtient en dérivant $F_Y$

$$
f_Y(y) 
= 
(g^{-1}(y))'\cdot f_X(g^{-1}(y)) 
= 
\frac{f_X (g^{ -1} (y))}{g'(g^{-1}(y))}
$$

</div>

Si on se rappelle que $x = g^{-1}(y)$

$$
f_Y(y) = \frac{f_X(x)}{g'(x)}
$$

---
title: "Exemples"
level: 3
---

# Exemples

<div class="block-ex">
<div class="block-title">Exemples</div>

- Si $g(x) = ax+b$ est affine avec $a > 0$ alors $g^{-1}(y) = \frac{y-b}{a}$ donc si $Y = aX + b$         
$$
f_Y(y) = \frac{1}{a}f_X(\frac{y-b}{a})
$$

- Si $Y = 1/X$ alors         
$$
f_Y(y) = \frac{1}{y^2}f_X(\frac{1}{y})
$$

- Si $Y = e^X$ alors         
$$
f_Y(y) = \frac{1}{y}f_X(\ln y)
$$

</div>

---
title: "Espérance de g(X)"
level: 3
---

# Espérance de g(X)

<div class="block-prop">
<div class="block-title">Proposition</div>

En général on a :

$$
\mathbb{E}(g(X)) = \int_{-\infty}^{\infty} g(x)f_X(x) dx
$$

Si $F_X$ est strictement croissante et que $Q_X$ est sa fonction quantile alors 

$$
\mathbb{E}(g(X)) = \int_0^1 g(Q_X(u)) du
$$

En faisant le changement de variable $u = F_X(x)$

</div>

---
title: "Lois classiques"
level: 2
class: section-slide
---

<div class="section-kicker">3. Variables aléatoires continues</div>

# Lois classiques

---
title: "Lois usuelles"
level: 3
---

# Lois usuelles

<div class="block-defn">
<div class="block-title">Lois à connaître</div>

1. Loi uniforme continue
2. Loi exponentielle
3. Loi Gamma
4. Loi Normale (Laplace-Gauss)
5. Loi Log-Normale
6. Loi de Cauchy

</div>

---
title: "Loi uniforme continue"
level: 3
---

# Loi uniforme continue

<div class="block-defn">
<div class="block-title">Définition</div>

On dit qu'une variable aléatoire $X$ suit une <span class="text-red"><strong>loi uniforme</strong></span> sur l'intervalle $[a,b]$, et 
on note <span class="text-red"><strong>$X\leadsto \mathcal{U}(a,b)$</strong></span>, si elle a pour densité 

$$
f(x)=
\left\{ 
\begin{array}{l} \frac{1}{b-a} \quad \text{si }x\in [a,b], \\ 
0 \quad \text{ sinon.} 
\end{array}\right.
$$

</div>

<div class="block-prop">
<div class="block-title">Proposition</div>

$$
E(X)=\frac{a+b}{2} \mbox{ et }
\text{Var}(X)=\frac{(a-b)^2}{12}
$$

</div>

---
title: "Loi exponentielle"
level: 3
---

# Loi exponentielle

<div class="block-defn">
<div class="block-title">Définition</div>

On dit qu'une variable aléatoire $X$ suit une <span class="text-red"><strong>loi exponentielle</strong></span> de paramètre $\lambda>0$, et 
on note <span class="text-red"><strong>$X\leadsto \mathcal{E}(\lambda)$</strong></span>, si elle a pour densité 
$f(x)=
\left\{ 
\begin{array}{l} \lambda e^{-\lambda x} \quad \text{si }x\geq 0, <br> 
0 \quad \text{ sinon.} 
\end{array}\right.$

</div>

<div class="block-prop">
<div class="block-title">Proposition</div>

$E(X)=\frac{1}{\lambda}$, $\text{Var}(X)=\frac{1}{\lambda^2}$ et $\sigma(X)=\frac{1}{\lambda}$.

</div>

---
title: "Propriété de la loi exponentielle"
level: 3
---

# Propriété de la loi exponentielle

<div class="block-prop">
<div class="block-title">Proposition</div>

Soit $\lambda>0$ et $T$ $\leadsto$ $\mathcal{E}(\lambda)$,  
alors, pour tout $t_2\geq t_1\geq 0$ :  

$$
P(T\geq t_2 | T\geq t_1)=P(T\geq t_2-t_1).
$$

</div>

<div class="block-defn">
<div class="block-title">Remarques</div>

En fiabilité, le paramètre $\lambda$ est souvent appelé <span class="text-red"><strong>taux de défaillance</strong></span> et $1/\lambda$ <span class="text-red"><strong>Mean Time Between Failure</strong></span>

</div>

---
title: "Lois gamma"
level: 3
---

# Lois gamma

<div class="block-defn">
<div class="block-title">Définition</div>

On dit qu'une variable aléatoire $X$ suit une <span class="text-red"><strong>loi gamma</strong></span> de paramètre $r$, et 
on note <span class="text-red"><strong>$X\leadsto \gamma_r$</strong></span>, si elle a pour densité 
$f(x)=
\left\{ 
\begin{array}{l} \frac{1}{\Gamma(r)} e^{-\ x} x^{r-1} \quad \text{si }x\geq 0, <br> 
0 \quad \text{ sinon.} 
\end{array}\right.$

</div>

<div class="block-defn">
<div class="block-title">Remarques</div>

1. On rappelle que $\Gamma(x) =\int_{0}^{+\infty} t^{x-1}e^{-t}dt$
2. Si $X\leadsto\mathcal{E}(\lambda)$ alors $\lambda X\leadsto \gamma_1$
3. Si $r$ est un entier positif, alors la loi de $X$ s'appelle <span class="text-red"><strong>loi de Erlang</strong></span>

</div>

---
title: "Propriété des Lois Gamma"
level: 3
---

# Propriété des Lois Gamma

<div class="block-prop">
<div class="block-title">Proposition</div>

Si $X\leadsto\gamma_r$,  alors :

1. $E(X) = r$
2. $\sigma(X) = \sqrt{r}$
3. $X$ est une espèce d'analogue continu de la loi de Poisson
4. Si $X$ et $Y$ sont deux variables aléatoires de lois $\gamma_r$ et $\gamma_s$ alors $X+Y$ suit une loi $\gamma_{r+s}$.

</div>

---
title: "Loi normale"
level: 3
---

# Loi normale

<div class="block-defn">
<div class="block-title">Contexte</div>

La loi normale est une des lois fondamentales dans le domaine des probabilités et des  statistiques. Elle fait partie des lois  les plus adaptées pour modéliser des phénomènes naturels comme  des mesures d'erreurs, des tests de conformité,  des prévisions...On parle aussi de loi gaussienne ou encore loi de Laplace-Gauss, ou parfois loi de Laplace. En fait, la loi normale est surtout utile à cause du <span class="text-red"><strong>théorème central limite</strong></span>.

</div>

---
title: "Loi normale"
level: 3
---

# Loi normale

<div class="block-defn">
<div class="block-title">Définition</div>

Une variable aléatoire $X$ suit  la <span class="text-red"><strong>loi normale</strong></span> de paramètres $m \in \mathbb{R}$ et $\sigma > 0$, notée\footnote{Dans certains livres cette loi est notée $\mathcal{N}(m, \sigma^2)$, en indiquant donc la variance en deuxième paramètre et non l'écart type.} <span class="text-red"><strong>$\mathcal{N}(m, \sigma)$</strong></span>, lorsqu'elle admet pour densité de probabilité, la fonction $f$ définie pour tout réel $x$ par :

$$
f(x)=\frac{1}{\sigma \sqrt{2 \pi} }e^{-\frac{1}{2}(\frac{x-\mu}{\sigma})^2}
$$

On notera :

$$
X \leadsto \mathcal{N}(m, \sigma)
$$

</div>

---
title: "Courbe de Gauss"
level: 3
---

# Courbe de Gauss

<img src="/assets/tikz_2.png" class="mx-auto max-h-64 rounded-lg" />
<p class="text-xs text-muted text-center">Deux exemples de densité de loi normale</p>

---
title: "Espérance et variance"
level: 3
---

# Espérance et variance

<div class="block-prop">
<div class="block-title">Proposition</div>

Si  $X$ $\leadsto$ $\mathcal{N}(m, \sigma)$, alors : 

$$
E(X)=m \quad\text{et}\quad \sigma(X)= \sigma
$$

</div>

---
title: "Loi normale centrée réduite"
level: 3
---

# Loi normale centrée réduite

<div class="block-defn">
<div class="block-title">Définition</div>

Si $X\leadsto\mathcal{N}(m, \sigma)$ alors $U = \frac{X-m}{\sigma} \leadsto\mathcal{N}(0, 1)$ est appelée <span class="text-red"><strong>loi normale centrée--réduite</strong></span>.<br>
Sa densité est :

$$
f(x)=\frac{1}{\sqrt{2 \pi} }e^{\frac{-x^2}{2} }
$$

On a : $E(U) = 0$ (donc centrée)  et $Var(U) = 1$ (donc réduite).

</div>

---
title: "Additivité"
level: 3
---

# Additivité

<div class="block-prop">
<div class="block-title">Proposition</div>

Si $X_1$ et $X_2$ sont deux variables aléatoires indépendantes de lois normales $\mathcal{N}_1(m_1, \sigma_1)$ et $\mathcal{N}_2(m_2, \sigma_2)$, alors la variable aléatoire $X_1 + X_2$ suit la loi normale :

$$
X_1+X_2 \leadsto
\mathcal{N}(m_1+m_2,\sqrt{ \sigma_1^2+ \sigma_2 ^2})
$$

</div>

---
title: "Densité de $U$"
level: 3
---

# Densité de $U$

<img src="/assets/tikz_3.png" class="mx-auto max-h-64 rounded-lg" />

<img src="/assets/tikz_4.png" class="mx-auto max-h-64 rounded-lg" />

---
title: "Valeurs remarquables"
level: 3
---

# Valeurs remarquables

<div class="block-prop">
<div class="block-title">Proposition</div>

Si $X\leadsto\mathcal{N}(m, \sigma)$ alors :

- 
- $P(m-\sigma \leq X \leq m+\sigma) \approx 0.68$.
- $P(m-2\sigma \leq X \leq m+2\sigma) \approx 0.95$.
- $P(m-3\sigma \leq X \leq m+3\sigma) \approx 0.998$.

</div>

---
title: "Loi Log-Normale"
level: 3
---

# Loi Log-Normale

<div class="block-defn">
<div class="block-title">Définition</div>

On dit que $X$ suit une <span class="text-red"><strong>loi Log-Normale</strong></span> si son logarithme népérien suit une loi normale

$$
ln(X) \leadsto\mathcal{N}(m, \sigma)
$$

</div>

---
title: "Loi de Cauchy"
level: 3
---

# Loi de Cauchy

<div class="block-defn">
<div class="block-title">Définition</div>

On dit que $X$ suit une <span class="text-red"><strong>loi de Cauchy</strong></span> de paramètres $x_0$ et $\gamma$, noté $X\leadsto C(x_0, \gamma)$ si sa densité est pour tout $x\in\mathbb{R}$

$$
f_X(x) = \frac{\gamma}{\pi}\frac{1}{\gamma^2+(x-x_0)^2}
$$

Le paramètre $x_0$ est le mode et la médiane de $X$.

</div>

<div class="block-prop">
<div class="block-title">Proposition</div>

$X$ n'a pas d'espérance, ni de variance<br>
Sa fonction de répartition est un $\arctan$<br>
Sa fonction quartile est une tangente<br>
La somme de va de Cauchy est encore de Cauchy<br>
Exemple de distribution avec heavy tail.

</div>

---
title: "Convergences de Loi"
level: 1
---

# Outils probabilistes

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Partie 1 : Outils probabilistes</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '4.'">
    <h3>4. Convergences de Loi</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>

---
title: "Types de convergence"
level: 2
class: section-slide
---

<div class="section-kicker">4. Convergences de Loi</div>

# Types de convergence

---
title: "Suite de variables aléatoires"
level: 3
---

# Suite de variables aléatoires

<div class="block-defn">
<div class="block-title">Principe</div>

Une suite de variables aléatoires $(X_n)$ est en fait une suite de fonction. <br>
Nous voulons donner un sens à la notion de convergence de cette suite vers une limite qui est aussi une variable aléatoire.<br>
Plusieurs types de convergence:

1. convergence en probabilité
2. convergence presque sûre
3. convergence en moyenne
4. convergence en loi

</div>

---
title: "Convergence en probabilité"
level: 3
---

# Convergence en probabilité

<div class="block-defn">
<div class="block-title">Définition</div>

La suite $(X_n)$ <span class="text-red"><strong>converge en probabilité</strong></span> vers la constante $a$ si et seulement si

$$
\forall \varepsilon>0, \forall \eta>0,\ \exists N\in\mathbb{N}, (n > N) \Rightarrow P(|X_n-a|>\varepsilon)<\eta
$$

On note $(X_n) \xrightarrow{P} a$.<br>
La suite <span class="text-red"><strong>$(X_n)$ converge en probabilité vers la v.a. $X$</strong></span> si et seulement si

$$
(X_n-X) \xrightarrow{P} 0
$$

que l'on note <span class="text-red"><strong>$(X_n) \xrightarrow{P} X$</strong></span>

</div>

---
title: "Convergence presque sûre"
level: 3
---

# Convergence presque sûre

<div class="block-defn">
<div class="block-title">Définition</div>

Deux variables aléatoires $X$ et $Y$ sont égales presque sûrement si

$$
P(\{ \omega\ | \ X(\omega) \neq Y(\omega)\} ) = 0
$$

La suite $(X_n)$ <span class="text-red"><strong>converge presque sûrement</strong></span> vers la v.a. $X$ si

$$
P(\{ \omega\ | \ \lim_{n\rightarrow\infty} X_n(\omega) \neq X(\omega)\} ) = 0
$$

</div>

<div class="block-defn">
<div class="block-title">Notation</div>

On note $(X_n) \xrightarrow{ps} X$

</div>

---
title: "Convergence en moyenne d'ordre p"
level: 3
---

# Convergence en moyenne d'ordre p

<div class="block-defn">
<div class="block-title">Définition</div>

La suite $(X_n)$ <span class="text-red"><strong>converge en moyenne d'ordre $p$</strong></span>vers la v.a. $X$ si

$$
\forall n\in\mathbb{N},\ E((X_n-X)^p) \mbox{ existe et }
$$

$$
E(|X_n-X|^p) \rightarrow 0
$$

</div>

<div class="block-defn">
<div class="block-title">Remarque</div>

On utilise en général $p=2$, ce qui donne la convergence en moyenne quadratique.

</div>

---
title: "Convergence en Loi"
level: 3
---

# Convergence en Loi

<div class="block-defn">
<div class="block-title">Définition</div>

Soit $(X_n)$ une suite de variables aléatoires et $(F_n)$ la suite de leur  fonction de répartition.<br>
On dit que $(X_n)$ <span class="text-red"><strong>converge en loi</strong></span> vers la v.a. $X$ de fonction de répartition $F$ si et seulement si en tout point de continuité $x\in\mathbb{R}$ de la fonction de répartition $F$ on a

$$
F_n(x) \rightarrow F(x)
$$

</div>

<div class="block-defn">
<div class="block-title">Notation</div>

$$
(X_n) \xrightarrow{\mathcal L} X
$$

</div>

---
title: "Propriétés de la convergence en Loi"
level: 3
---

# Propriétés de la convergence en Loi

<div class="block-prop">
<div class="block-title">Proposition</div>

Si $(X_n) \xrightarrow{\mathcal L} X$, alors

1. pour des v.a. discrètes, la convergence en loi donne 
$$
\forall x\in\mathbb{R}\ \lim_{n\rightarrow\infty} P(X_n = x) = P(X=x)
$$

2. Si $(f_n)$ est la suite des fonctions de densité des v.a. $(X_n)$ et $f$ la densité de $X$ alors 
$$
\forall x\in\mathbb{R},\ \lim_{n\rightarrow\infty}f_n(x) = f(x)
$$

</div>

---
title: "Lien entre les convergences"
level: 3
---

# Lien entre les convergences

<div class="block-prop">
<div class="block-title">Proposition</div>

La hiérarchie des différents types de convergence est le suivant :
[htbp]

<img src="/assets/convergences.png" class="mx-auto max-h-72 rounded-lg" />
<p class="text-xs text-muted text-center">D'après Saporta</p>

</div>

---
title: "Théorème de De Moivre-Laplace"
level: 2
class: section-slide
---

<div class="section-kicker">4. Convergences de Loi</div>

# Théorème de De Moivre-Laplace

---
title: "Théorème de De Moivre-Laplace"
level: 3
---

# Théorème de De Moivre-Laplace

<div class="block-prop">
<div class="block-title">Proposition</div>

Si $(X_n)$ est une suite de variables aléatoires suivant  des lois binomiales $\mathcal{B}(m,p)$ alors

$$
\frac{X_n-mp}{\sqrt{mp(1-p)} } \xrightarrow{\cal L} {\cal N}(0, 1)
$$

</div>

<div class="block-ex">
<div class="block-title">Pratiquement</div>

Ce théorème permet d'approximer une loi binomiale par une loi normale centrée réduite.<br>
Dans la pratique on prend 
$n > 30, np \geq 5$ et $n(1-p) \geq 5$

</div>

---
title: "Correction de continuité"
level: 3
---

# Correction de continuité

Quand on utilise la loi normale comme approximation de la loi binomiale, on remplace une v.a. discrète par une v.a. continue. Mais, lorsque la loi est discrète, la probabilité est donnée pour des valeurs isolées, alors que pour une loi continue, elle est donnée pour des intervalles. Il faut donc associer un intervalle à chaque valeur isolée $k$. Cet intervalle est en général choisi sous la forme $] k - 1/2, k+1/2[$ 

<img src="/assets/tikz_5.png" class="mx-auto max-h-64 rounded-lg" />

---
title: "Théorème de De Moivre-Laplace"
level: 3
---

# Théorème de De Moivre-Laplace

<div class="block-ex">
<div class="block-title">Correction de continuité</div>

Ainsi, si $X\leadsto \mathcal{B}(n,p)$ et que son approximation par un loi normale 
$X\approx Y\leadsto \mathcal{N}(np,\sqrt{np(1-p)}$ est justifiée, on peut poser : 

$$
P(X=k) \approx P(k-\frac{1}{2} \leq Y \leq k+\frac{1}{2}) \label{approxX=k}.
$$

En plus d'approcher une loi par une autre loi, on a fait une correction appelée 
<span class="text-red"><strong>correction de continuité</strong></span>.

</div>

---
title: "Convergence Loi de Poisson"
level: 2
class: section-slide
---

<div class="section-kicker">4. Convergences de Loi</div>

# Convergence Loi de Poisson

---
title: "Convergence Loi de Poisson"
level: 3
---

# Convergence Loi de Poisson

<div class="block-prop">
<div class="block-title">Proposition</div>

Si $(X_\lambda)$ est une suite de variables aléatoires suivant  des lois de Poisson $\mathcal{P}(\lambda)$ alors

$$
\mbox{Si } \lambda\rightarrow\infty,\ \frac{X_\lambda-\lambda}{\sqrt{\lambda} } \xrightarrow{\cal L} {\cal N}(0, 1)
$$

</div>

<div class="block-ex">
<div class="block-title">Pratiquement</div>

L'approximation est très satisfaisante pour $\lambda > 18$.<br>
Ici encore il faudra effectuer une correction de continuité.

</div>

---
title: "Théorème central limite"
level: 2
class: section-slide
---

<div class="section-kicker">4. Convergences de Loi</div>

# Théorème central limite

---
title: "Le théorème central limite"
level: 3
---

# Le théorème central limite

<div class="block-theo">
<div class="block-title">Théorème</div>

Soit  $(X_n)$ est une suite de variables aléatoires <span class="text-red"><strong>indépendantes</strong></span> de même d'espérance $\mu$ et d'écart type $\sigma$. <br>
Alors si on pose $S_n = \sum_{k=1}^n X_k$ 

- $S_n \xrightarrow{\cal L} {\cal N}(n\mu, \sigma \sqrt{n})$
- la moyenne $\bar{X}_n=\frac{S_n}{n} \xrightarrow{\cal L} \mathcal{N}(\mu, \frac{\sigma}{ \sqrt{n} })$
- $\frac{S_n- n\mu}{\sigma \sqrt{n} }  \xrightarrow{\cal L}  \mathcal{N}(0,1)$.

</div>

---
title: "Théorème central limite"
level: 3
---

# Théorème central limite

<div class="block-defn">
<div class="block-title">Remarque</div>

Le théorème central limite met en évidence une <strong>propriété <br> d'universalité de la loi normale </strong>: même si la loi (commune) des $X_i$ n'est pas une loi normale, la loi de leur somme (ou de leur moyenne) en est quasiment une, à condition que $n$ soit assez grand. En pratique la condition '$n$ assez grand' est considérée comme valide lorsque $n\geq 30$.

</div>

---
title: "Vecteur de V.A."
level: 1
---

# Outils probabilistes

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Partie 1 : Outils probabilistes</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '5.'">
    <h3>5. Vecteur de V.A.</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>

---
title: "Couple de Variables Aléatoires"
level: 2
class: section-slide
---

<div class="section-kicker">5. Vecteur de V.A.</div>

# Couple de Variables Aléatoires

---
title: "Couple de Variables Aléatoires"
level: 3
---

# Couple de Variables Aléatoires

<div class="ppt-cols-equal">
<div>

</div>
<div>

</div>
</div>

---
title: "Couple de variables aléatoires"
level: 3
---

# Couple de variables aléatoires

<div class="block-defn">
<div class="block-title">Définition</div>

Si $X$ et $Y$ sont deux variables aléatoires réelles définies sur le même espace probabilisé $(\Omega, {\cal C}, P)$, on considère l'application 

$$
(X, Y) : \Omega \rightarrow \mathbb{R}^2
$$

Si on muni $\mathbb{R}^2$ de sa tribu boréllienne, on dira que $(X,Y)$ est un couple de variables aléatoires.<br>
Si $E = [a, b]\times [c,d] \subset \mathbb{R}^2$ alors

$$
P( (X,Y) \in E) = P((a\leq X\leq b) \cap (c\leq Y\leq d))
$$

</div>

---
title: "Couple de v.a. discrètes"
level: 2
class: section-slide
---

<div class="section-kicker">5. Vecteur de V.A.</div>

# Couple de v.a. discrètes

---
title: "Loi conjointe"
level: 3
---

# Loi conjointe

<div class="block-defn">
<div class="block-title">Définition</div>

Si $X$ et $Y$ sont deux variables aléatoires discrètes qui prennent respectivement les valeurs $x_i$ et $y_j$ en nombre fini ou dénombrable, alors la loi  <span class="text-red"><strong>conjointe</strong></span> de $(X,Y)$ est définie par les nombres

$$
p_{ij} = P_{XY}(x_i; y_j) = P(X = x_i \cap Y = y_j)
$$

</div>

<div class="block-defn">
<div class="block-title">Remarque</div>

Dans le cas fini cette loi peut se mettre sous forme de table.<br>
On a 

$$
\sum_i\sum_j p_{ij} = 1
$$

</div>

---
title: "Lois marginales"
level: 3
---

# Lois marginales

<div class="block-defn">
<div class="block-title">Définition</div>

On appelle <span class="text-red"><strong>lois marginales</strong></span> de $(X,Y)$ les lois de $X$ et de $Y$ prises séparément.

1. Loi marginale de $X$ : 
$$
P(X = x_i) = \sum_j p_{ij} = p_{i\bullet}
$$

2. Loi marginale de $Y$ : 
$$
P(Y = y_j) = \sum_i p_{ij} = p_{\bullet j}
$$

</div>

---
title: "Lois conditionnelles"
level: 3
---

# Lois conditionnelles

<div class="block-defn">
<div class="block-title">Définition</div>

Comme les événements $\{X = x_i\}$ et $\{ Y = y_j\}$ sont de probabilités non nulles, on peut définir deux familles de <span class="text-red"><strong>lois conditionnelles</strong></span> selon que l'on connaît la valeur prise pr $X$ ou par $Y$ :

1. Loi conditionnelle de $X$ sachant $Y=y_j$ :  
$$
P(X = x_i\ |\ Y=y_j) = \frac{p_{ij} }{p_{\bullet j} } = \frac{P(X = x_i \cap Y=y_j)}{P(Y=y_j)}
$$

2. Loi conditionnelle de $Y$ sachant $X=x_i$ :  
$$
P(Y = y_j\ |\ X=x_i) = \frac{p_{ij} }{p_{i\bullet} } = \frac{P(X = x_i \cap Y=y_j)}{P(X=x_i)}
$$

</div>

---
title: "Indépendance"
level: 3
---

# Indépendance

<div class="block-defn">
<div class="block-title">Définition</div>

Avec les notations ci-dessus, l'indépendance des variables aléatoires $X$ et $Y$ s'exprime en imposant que pour tout $i$ et pour tout $j$ on a 

$$
p_{ij} = p_{i\bullet} \times p_{\bullet j}
$$

Ce qui signifie que les lois conditionnelles sont toutes égales :

$$
\forall j\ P(X = x_i\ |\ Y=y_j) = p_{i\bullet} = P(X = x_i)
$$

et

$$
\forall i\ P(Y = y_j\ |\ X=x_i) = p_{\bullet j} = P(Y = y_j)
$$

</div>

---
title: "Corrélation linéaire"
level: 3
---

# Corrélation linéaire

<div class="block-defn">
<div class="block-title">Définition</div>

On rappelle la définition de <span class="text-red"><strong>covariance</strong></span>

$$
cov(X,Y) = E(XY) - E(X)E(Y)
$$

avec $cov(X,X) = Var(X)$ et $cov(Y,Y) = Var(Y)$

</div>

<div class="block-defn">
<div class="block-title">Définition</div>

Le coefficient de <span class="text-red"><strong>corrélation linéaire</strong></span> entre $X$ et $Y$ est 

$$
\rho = \frac{cov(X,Y)}{\sigma_X \sigma_Y}
$$

qui est toujours compris entre -1 et 1.

</div>

---
title: "Espérance conditionnelle"
level: 3
---

# Espérance conditionnelle

<div class="block-defn">
<div class="block-title">Définition</div>

On appelle <span class="text-red"><strong>espérance de $Y$ sachant $X=x_i$</strong></span>,  la quantité

$$
E(Y\ | \ X=x_i) = \sum_j y_j\cdot P(Y=y_j\ |\ x=x_i) = \sum_j y_j \cdot\frac{p_{ij} }{p_{\bullet j} }
$$

</div>

<div class="block-defn">
<div class="block-title">Remarque</div>

Comme $E(Y\ | \ X=x)$ dépend de $x$, on peut écrire $E(Y\ | \ X=x) = \phi(x)$. La fonction $\phi$ s'appelle <span class="text-red"><strong>fonction de régression de $Y$ en $X$</strong></span>.

</div>

---
title: "Espérance conditionnelle"
level: 3
---

# Espérance conditionnelle

<div class="block-defn">
<div class="block-title">Définition</div>

On définit une nouvelle variable aléatoire appelée <span class="text-red"><strong>espérance conditionnelle de $Y$ sachant $X$</strong></span> avec

$$
E(Y | X) = \phi(X)
$$

</div>

<div class="block-prop">
<div class="block-title">Proposition</div>

1. $E(Y_1+Y_2 | X) = E(Y_1| X) + E(Y_2 | X)$
2. Théorème de l'espérance totale  
$$
E[E(Y|X)] = E(Y)
$$

</div>

---
title: "Couple quelconque"
level: 2
class: section-slide
---

<div class="section-kicker">5. Vecteur de V.A.</div>

# Couple quelconque

---
title: "Loi conjointe et marginales"
level: 3
---

# Loi conjointe et marginales

<div class="block-defn">
<div class="block-title">Définition</div>

Si $(X,Y)$ est un couple de v.a. continues, alors la fonction de répartition du couple est la fonction
$
H : \mathbb{R}^2 \rightarrow [0, 1]
$
tel que 

$$
H(x,y) = P(X< x \cap Y< y)
$$

</div>

<div class="block-defn">
<div class="block-title">Définition</div>

Les fonctions de répartition marginales de $X$ et de $Y$ sont 

$$
F(x) = H(x, \infty) = P(X < x)
$$

$$
G(y) = H(\infty, y) = P(Y < y)
$$

</div>

---
title: "propriétés des lois marginales"
level: 3
---

# propriétés des lois marginales

<div class="block-prop">
<div class="block-title">Proposition</div>

Si le couple $(X,Y)$ admet une densité de probabilité $h(x,y)$, alors on a 

$$
h(x,y) = \frac{\partial H}{\partial x \partial y}
$$

et les densités marginales s'obtiennent par intégration

$$
f(x) = \int_\mathbb{R} h(x,y)dy \mbox{ et } g(x) = \int_\mathbb{R} h(x,y)dx
$$

</div>

---
title: "Vecteurs aléatoires"
level: 2
class: section-slide
---

<div class="section-kicker">5. Vecteur de V.A.</div>

# Vecteurs aléatoires

---
title: "Vecteurs aléatoires réels"
level: 3
---

# Vecteurs aléatoires réels

<div class="block-defn">
<div class="block-title">Définition</div>

Un <span class="text-red"><strong>vecteur aléatoire</strong></span> $\mathbf{X} = (X_1, X_2, \ldots X_p)$ est défini comme un $p$-uple de variables aléatoires réelles.

</div>

<div class="block-defn">
<div class="block-title">Fonction de répartition</div>

La fonction de répartition du vecteur $\mathbf{X} = (X_1, X_2, \ldots X_p)$ est la fonction $F : \mathbb{R}^p \rightarrow [0, 1]$ définie par 

$$
F(x_1, x_2,\ldots,x_p) = P(X_1<x_1\cap X_2 < x_2\cap \cdots \cap X_p<x_p)
$$

</div>

---
title: "Espérance"
level: 3
---

# Espérance

<div class="block-defn">
<div class="block-title">Définition</div>

L'espérance du vecteur aléatoire $\mathbf{X} = (X_1, X_2, \ldots X_p)$ est le vecteur $\boldsymbol{\mu} \in\mathbb{R}^p$ défini par

$$
\boldsymbol{\mu} = E(\mathbf{X}) = \begin{pmatrix}
E(X_1)\\
E(X_2)\\
\vdots\\
E(X_p)
\end{pmatrix}
$$

</div>

---
title: "Propriété"
level: 3
---

# Propriété

<div class="block-prop">
<div class="block-title">Proposition</div>

Le vecteur $\mathbf{X} - \boldsymbol\mu$ est centré, c'est à dire
$E(\mathbf{X} - \boldsymbol\mu) = \mathbf{0}$

</div>

---
title: "Matrice de variance-covariance"
level: 3
---

# Matrice de variance-covariance

<div class="block-defn">
<div class="block-title">Définition</div>

La <span class="text-red"><strong>matrice de variance-covariance</strong></span> du vecteur aléatoire $\mathbf{X} = (X_1, X_2, \ldots X_p)$ est la matrice $\boldsymbol\Sigma$ symétrique $p\times p$

$$
\boldsymbol\Sigma= \begin{pmatrix}
\sigma^2_1 & cov(X_1,X_2) & cov(X_1, X_3) & \cdots & cov(X_1, X_p)\\
cov(X_2,X_1) & \sigma^2_2 & cov(X_2,X_3) & \cdots & cov(X_2, X_p)\\
\vdots & \vdots & \vdots & \vdots & \vdots \\
cov(X_p,X_1) & cov(X_p,X_2) & cov(X_p,X_3) & \cdots & \sigma^2_p\\
\end{pmatrix}
$$

</div>

---
title: "Propriété"
level: 3
---

# Propriété

<div class="block-prop">
<div class="block-title">Proposition</div>

1. On a  
$$
\boldsymbol\Sigma = E(\mathbf{X}\mathbf{X}^T) - \boldsymbol\mu \boldsymbol\mu^T
$$

2. Si les $X_i$ sont réduites, alors $\boldsymbol\Sigma$ est la <span class="text-red"><strong>matrice de corrélation</strong></span> 
$$
\boldsymbol\Sigma= \begin{pmatrix} 1 & \rho_{23} & \rho_{13}& \cdots & \rho_{1p}\\ \rho_{21} & 1 & \rho_{23} & \cdots & \rho_{2p}\\ \vdots & \vdots & \vdots & \vdots & \vdots \\ \rho_{p1} & \rho_{p2}& \rho_{p3} & \cdots & 1\\ \end{pmatrix}
$$

3. Si en plus les $X_i$ sont deux à deux indépendantes, alors $\boldsymbol\Sigma = \mathbf{I_p}$

</div>

---
title: "Lois du Khi-deux"
level: 2
class: section-slide
---

<div class="section-kicker">5. Vecteur de V.A.</div>

# Lois du Khi-deux

---
title: "Lois du $\chi^2$"
level: 3
---

# Lois du $\chi^2$

<div class="block-defn">
<div class="block-title">Définition</div>

Si $U_1, U_2, \ldots, U_p$ sont $p$ variables aléatoires ${\cal N}(0,1)$ indépendantes, on appelle <span class="text-red"><strong>loi du khi-deux à $p$ degrés de liberté</strong></span> $\chi^2_p$ la loi de la variable 

$$
X = \sum_{i=1}^p U_i^2
$$

Et on écrit 
<div class="text-red">

$$
X \leadsto \chi^2_p
$$

</div>

</div>

---
title: "Propriétés du $\chi^2$"
level: 3
---

# Propriétés du $\chi^2$

<div class="block-prop">
<div class="block-title">Proposition</div>

1. $E(\chi^2_p) = p$ et $Var(\chi^2_p) = 2p$
2. Si $X$ et $Y$ sont deux v.a. indépendantes suivant des lois de khi-deux à $p$ et $q$ degrés de liberté, alors  $X+Y$ suit une loi $\chi^2_{p+q}$
3. Si $\mathbf{X}$ suit une loi normale à $p$ dimension d'espérance $\mu$ et de matrice de variance-covariance $\boldsymbol\Sigma$ inversible, alors  
$$
D^2 = (\mathbf{X-\boldsymbol\mu)}^T \boldsymbol\Sigma^{-1} \mathbf{(X-\boldsymbol\mu)}
$$
suit une loi $\chi^2_p$

</div>

---
title: "Loi de Student"
level: 2
class: section-slide
---

<div class="section-kicker">5. Vecteur de V.A.</div>

# Loi de Student

---
title: "Lois de Student"
level: 3
---

# Lois de Student

<div class="block-defn">
<div class="block-title">Définition</div>

Soit $U$ est une variable aléatoire ${\cal N}(0,1)$ et $X$ suivant un $\chi^2_n$ indépendantes;<br>
Alors la variable aléatoire

$$
T_n = \frac{U}{\sqrt{\frac{X}{n} } }
$$

suit une <span class="text-red"><strong>loi de Student à $n$ degrés de liberté</strong></span> et on écrit 

$$
T_n \leadsto St(n)
$$

</div>

---
title: "Propriétés de Student"
level: 3
---

# Propriétés de Student

<div class="block-prop">
<div class="block-title">Proposition</div>

1. $E(T_n) = 0$ si $n > 1$
2. $Var(T_n) = \frac{n}{n-2}$ si $n>2$
3. Pour $n=1$ la loi de Student devient la loi de Cauchy

</div>
