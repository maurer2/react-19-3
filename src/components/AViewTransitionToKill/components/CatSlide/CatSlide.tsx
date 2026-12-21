type CatSlideProps = {
  name: string;
};

export default function CatSlide({ name }: CatSlideProps) {
  return <li data-label={name}>{name}</li>;
}
