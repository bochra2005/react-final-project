type Props ={
  message: string;
}

export function SuccessMessage({ message }: Props) {
  return (
    <div className="rounded-lg bg-green-50 p-4 border border-green-200 mt-4">
      <p className="text-sm font-medium text-green-800">{message}</p>
    </div>
  );
}
