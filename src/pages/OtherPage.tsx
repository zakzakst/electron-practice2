import { Link } from 'react-router';
import { Button } from '@/components/ui/button';

type Props = {
  title: string;
};

export const OtherPage = ({ title }: Props) => {
  return (
    <>
      <title>{title}</title>
      <h1>{title}</h1>
      <Button>test</Button>
      <Link to="/">ホーム</Link>
    </>
  );
};
