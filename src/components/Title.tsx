type TitleProps = {
  headLine: string;
};

function Title({ headLine }: TitleProps) {
  return (
    <h2>{headLine}</h2>
  );
}

export default Title;
