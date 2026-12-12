export type FormulaId =
  | 'prevalence'
  | 'mir'
  | 'bias'
  | 'paradox'
  | 'rho'
  | 'cvk'
  | 'assortativity';

interface MathFormulaProps {
  id: FormulaId;
  size?: 'sm' | 'md';
}

function Fraction({
  num,
  den,
}: {
  num: React.ReactNode;
  den: React.ReactNode;
}) {
  return (
    <span className="inline-flex flex-col items-center justify-center align-middle mx-1 leading-[1.1]">
      <span className="px-1 pb-[2px] border-b border-[var(--color-text-primary)]">
        {num}
      </span>
      <span className="px-1 pt-[2px]">{den}</span>
    </span>
  );
}

function Summation({
  lower,
  upper,
}: {
  lower: React.ReactNode;
  upper?: React.ReactNode;
}) {
  return (
    <span className="inline-flex flex-col items-center justify-center align-middle mx-0.5 leading-none">
      {upper && (
        <span className="text-[9px] not-italic tds-font-mono mb-[1px]">
          {upper}
        </span>
      )}
      <span className="text-[17px] leading-[0.95] font-normal not-italic">
        ∑
      </span>
      <span className="text-[9px] not-italic tds-font-mono mt-[1px]">
        {lower}
      </span>
    </span>
  );
}

function Var({ children }: { children: React.ReactNode }) {
  return (
    <span className="tds-font-en-editorial italic font-normal">
      {children}
    </span>
  );
}

export function MathFormula({ id, size = 'md' }: MathFormulaProps) {
  const textSizeClass = size === 'sm' ? 'text-[12px]' : 'text-[13px]';

  return (
    <div
      dir="ltr"
      className={`${textSizeClass} text-[var(--color-text-primary)] inline-flex flex-wrap items-center justify-center gap-y-1 leading-[1.6] select-text`}
    >
      {id === 'prevalence' && (
        <>
          <Var>p</Var>
          <span className="mx-1">=</span>
          <Fraction num="1" den={<Var>N</Var>} />
          <Summation lower={<><Var>i</Var>=1</>} upper={<Var>N</Var>} />
          <Var>x</Var>
          <sub>
            <Var>i</Var>
          </sub>
        </>
      )}

      {id === 'mir' && (
        <>
          <span className="tds-font-en-editorial font-normal">MIR</span>
          <span className="mx-1">=</span>
          <Fraction num="1" den={<Var>N</Var>} />
          <Summation lower={<><Var>i</Var>=1</>} upper={<Var>N</Var>} />
          <span className="mx-0.5 font-semibold">𝟙</span>
          <span>
            (<Var>k</Var>
            <sub>
              <Var>i</Var>
            </sub>
            &nbsp;&gt;&nbsp;0&nbsp;∧&nbsp;2<Var>a</Var>
            <sub>
              <Var>i</Var>
            </sub>
            &nbsp;&gt;&nbsp;<Var>k</Var>
            <sub>
              <Var>i</Var>
            </sub>
            )
          </span>
        </>
      )}

      {id === 'bias' && (
        <>
          <span className="tds-font-en-editorial font-normal">LEB</span>
          <span className="mx-1">=</span>
          <Fraction
            num="1"
            den={
              <>
                <Var>N</Var>
                <sub>
                  <Var>k</Var>&gt;0
                </sub>
              </>
            }
          />
          <Summation
            lower={
              <>
                <Var>i</Var>:<Var>k</Var>
                <sub>
                  <Var>i</Var>
                </sub>
                &gt;0
              </>
            }
          />
          <Fraction
            num={
              <>
                <Var>a</Var>
                <sub>
                  <Var>i</Var>
                </sub>
              </>
            }
            den={
              <>
                <Var>k</Var>
                <sub>
                  <Var>i</Var>
                </sub>
              </>
            }
          />
          <span className="mx-1">−</span>
          <Var>p</Var>
        </>
      )}

      {id === 'paradox' && (
        <>
          <span>
            ⟨<Var>k</Var>⟩&nbsp;vs&nbsp;⟨<Var>k</Var>
            <sub>nn</sub>⟩
          </span>
          <span className="mx-1">=</span>
          <Fraction
            num="1"
            den={
              <>
                <Var>N</Var>
                <sub>
                  <Var>k</Var>&gt;0
                </sub>
              </>
            }
          />
          <Summation
            lower={
              <>
                <Var>i</Var>:<Var>k</Var>
                <sub>
                  <Var>i</Var>
                </sub>
                &gt;0
              </>
            }
          />
          <Fraction
            num="1"
            den={
              <>
                <Var>k</Var>
                <sub>
                  <Var>i</Var>
                </sub>
              </>
            }
          />
          <Summation
            lower={
              <>
                <Var>j</Var>∈<Var>N</Var>(<Var>i</Var>)
              </>
            }
          />
          <Var>k</Var>
          <sub>
            <Var>j</Var>
          </sub>
        </>
      )}

      {id === 'rho' && (
        <>
          <span>
            <Var>ρ</Var>
            <sub>
              <Var>k</Var>,<Var>x</Var>
            </sub>
          </span>
          <span className="mx-1">=</span>
          <Fraction
            num={
              <>
                <Summation lower={<Var>i</Var>} />
                (<Var>k</Var>
                <sub>
                  <Var>i</Var>
                </sub>
                −<span className="overline">k</span>)(<Var>x</Var>
                <sub>
                  <Var>i</Var>
                </sub>
                −<span className="overline">x</span>)
              </>
            }
            den={
              <>
                σ<sub><Var>k</Var></sub> · σ<sub><Var>x</Var></sub> · <Var>N</Var>
              </>
            }
          />
        </>
      )}

      {id === 'cvk' && (
        <>
          <span>
            CV<sub><Var>k</Var></sub>
          </span>
          <span className="mx-1">=</span>
          <Fraction
            num={
              <>
                σ<sub><Var>k</Var></sub>
              </>
            }
            den={
              <>
                ⟨<Var>k</Var>⟩
              </>
            }
          />
        </>
      )}

      {id === 'assortativity' && (
        <>
          <Var>r</Var>
          <span className="mx-1">=</span>
          <Fraction
            num={
              <>
                <Fraction num="1" den={<Var>M</Var>} />
                <Summation lower={<Var>e</Var>} />
                <Var>k</Var>
                <sub>u</sub>
                <Var>k</Var>
                <sub>v</sub>
                − [
                <Fraction num="1" den={<Var>M</Var>} />
                <Summation lower={<Var>e</Var>} />
                <Fraction
                  num={
                    <>
                      <Var>k</Var>
                      <sub>u</sub>+<Var>k</Var>
                      <sub>v</sub>
                    </>
                  }
                  den="2"
                />
                ]<sup>2</sup>
              </>
            }
            den={
              <>
                <Fraction num="1" den={<Var>M</Var>} />
                <Summation lower={<Var>e</Var>} />
                <Fraction
                  num={
                    <>
                      <Var>k</Var>
                      <sub>u</sub>
                      <sup>2</sup>+<Var>k</Var>
                      <sub>v</sub>
                      <sup>2</sup>
                    </>
                  }
                  den="2"
                />
                − [
                <Fraction num="1" den={<Var>M</Var>} />
                <Summation lower={<Var>e</Var>} />
                <Fraction
                  num={
                    <>
                      <Var>k</Var>
                      <sub>u</sub>+<Var>k</Var>
                      <sub>v</sub>
                    </>
                  }
                  den="2"
                />
                ]<sup>2</sup>
              </>
            }
          />
        </>
      )}
    </div>
  );
}
