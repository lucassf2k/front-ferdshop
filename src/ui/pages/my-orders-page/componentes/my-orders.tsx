import type { OrderModelWithProducts } from '@/domain/model/order';
import { Button } from '@/ui/components/ui/button';
import { getFallbackImage } from '@/ui/lib/get-fallback-image';
import { Link } from 'react-router';
import { CardWithAnimate } from '../../dashboard/orders/components/card-with-animate';
import { useEffect, useMemo } from 'react';

interface Props {
  onResetSearch: () => void;
  orders: OrderModelWithProducts[];
}

const formatCurrency = (value: number) =>
  value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });

const formatDate = (date: string | null) =>
  date ? new Date(date).toLocaleString('pt-BR') : 'Não informado';

const statusLabels: Record<string, string> = {
  PENDING: 'Pendente',
  CONFIRMED: 'Confirmado',
  PREPARING: 'Em preparação',
  COMPLETED: 'Concluído',
  CANCELLED: 'Cancelado',
};

const paymentLabels: Record<string, string> = {
  PIX: 'PIX',
  CARD: 'Cartão',
  CASH: 'Dinheiro',
};

export const MyOrders = ({ orders, onResetSearch }: Props) => {
  const completedOrders = useMemo(() => {
    return orders.filter((order) => order.status === 'PAID');
  }, [orders]);

  const pendingOrders = useMemo(() => {
    return orders.filter((order) => {
      return ['PENDING', 'CONFIMED'].includes(order.status);
    });
  }, [orders]);

  useEffect(() => console.log(orders), [orders]);

  return (
    <div className="mt-20 flex min-h-[calc(100vh-80px)] w-full flex-col items-center bg-slate-100">
      <div className="flex h-32 w-full flex-col items-center bg-amber-500">
        <h2 className="mt-4 text-3xl font-bold text-white">Seus pedidos</h2>
        <p className="text-md mt-2 text-white">admin@mail.com</p>
      </div>
      <div className="-mt-9 flex w-2/3 flex-col rounded-xl bg-white p-5 shadow-sm">
        <div className="flex w-full items-center justify-between">
          <h5 className="text-xl font-bold">Próximas entregas</h5>
          <Button
            className="cursor-pointer bg-transparent text-sm text-amber-500 hover:bg-transparent"
            onClick={onResetSearch}
          >
            Nova consulta
          </Button>
        </div>
        <div className="mx-4 mt-4 flex flex-col gap-4">
          {pendingOrders.map((order, index) => (
            <CardWithAnimate title={`Seu pedido 0${index + 1}`} key={order.id}>
              <div className="w-full space-y-5 rounded-xl border p-5">
                {/* Cabeçalho */}
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-muted-foreground text-sm">Pedido</p>
                    <h2 className="font-semibold">{order.id}</h2>
                  </div>

                  <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-700">
                    {statusLabels[order.status] ?? order.status}
                  </span>
                </div>

                <div className="space-y-2 text-sm">
                  <p>
                    <strong>Data:</strong>{' '}
                    {formatDate(order.createdAt.toString())}
                  </p>
                  <p>
                    <strong>Última atualização:</strong>{' '}
                    {formatDate(order.updatedAt.toString())}
                  </p>
                </div>

                <div className="border-t" />

                {/* Cliente */}
                <section className="space-y-2">
                  <h3 className="font-semibold">Dados do cliente</h3>

                  <p className="text-sm">
                    <strong>Nome:</strong>{' '}
                    {order.customerName ?? 'Não informado'}
                  </p>

                  <p className="text-sm">
                    <strong>Telefone:</strong>{' '}
                    {order.customerPhone ?? 'Não informado'}
                  </p>

                  <p className="text-sm">
                    <strong>WhatsApp:</strong>{' '}
                    {order.sendWhastsapp ? 'Solicitado' : 'Não solicitado'}
                  </p>
                </section>

                <div className="border-t" />

                {/* Entrega */}
                <section className="space-y-2">
                  <h3 className="font-semibold">Entrega</h3>

                  <p className="text-sm">
                    <strong>Modalidade:</strong>{' '}
                    {order.deliveryOption === 'PICKUP' ? 'Retirada' : 'Entrega'}
                  </p>

                  {order.deliveryOption !== 'PICKUP' && (
                    <>
                      <p className="text-sm">
                        <strong>Endereço:</strong>{' '}
                        {order.deliveryAddress ?? 'Não informado'}
                      </p>

                      <p className="text-sm">
                        <strong>Número:</strong>{' '}
                        {order.withoutAddressNumber
                          ? 'Sem número'
                          : (order.addressNumber ?? 'Não informado')}
                      </p>

                      <p className="text-sm">
                        <strong>Complemento:</strong>{' '}
                        {order.complement ?? 'Não informado'}
                      </p>

                      <p className="text-sm">
                        <strong>Referência:</strong>{' '}
                        {order.reference ?? 'Não informada'}
                      </p>

                      <p className="text-sm">
                        <strong>Localização:</strong>{' '}
                        {order.latitude && order.longitude
                          ? `${order.latitude}, ${order.longitude}`
                          : 'Não informada'}
                      </p>
                    </>
                  )}
                </section>

                <div className="border-t" />

                {/* Agendamento */}
                <section className="space-y-2">
                  <h3 className="font-semibold">Agendamento</h3>

                  <p className="text-sm">
                    <strong>Pedido agendado:</strong>{' '}
                    {order.scheduleOrder ? 'Sim' : 'Não'}
                  </p>

                  {order.scheduleOrder && (
                    <p className="text-sm">
                      <strong>Data agendada:</strong>{' '}
                      {order.scheduleDate
                        ? formatDate(order.scheduleDate.toString())
                        : 'Não informado'}
                    </p>
                  )}
                </section>

                <div className="border-t" />

                {/* Produtos */}
                <section className="space-y-3">
                  <h3 className="font-semibold">
                    Produtos ({order.orderItems.length})
                  </h3>

                  {order.orderItems.map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <img
                        src={`/uploads/${item.product.imageUrl}`}
                        alt={item.product.name ?? 'Produto'}
                        onError={getFallbackImage()}
                        className="h-16 w-16 rounded-md object-cover"
                        loading="lazy"
                      />

                      <div className="min-w-0 flex-1">
                        <p className="font-medium">
                          {item.product.name ?? 'Produto não identificado'}
                        </p>

                        <p className="text-muted-foreground text-xs">
                          {item.product.description ?? 'Sem descrição'}
                        </p>

                        <p className="text-muted-foreground text-sm">
                          {item.quantity} x {formatCurrency(item.unitPrice)}
                        </p>
                      </div>

                      <strong className="text-sm">
                        {formatCurrency(item.quantity * item.unitPrice)}
                      </strong>
                    </div>
                  ))}
                </section>

                <div className="border-t" />

                {/* Pagamento */}
                <section className="space-y-2">
                  <h3 className="font-semibold">Pagamento</h3>

                  <p className="text-sm">
                    <strong>Método:</strong>
                    {order.payment?.method
                      ? paymentLabels[order.payment.method]
                      : 'Não identificado'}
                  </p>

                  <p className="text-sm">
                    <strong>Valor:</strong>
                    {order.payment?.amount
                      ? formatCurrency(order.payment.amount)
                      : 'Não identificado'}
                  </p>

                  <p className="text-sm">
                    <strong>Pagamento registrado:</strong>{' '}
                    {order.payment?.createdAt
                      ? formatDate(order.payment.createdAt.toString())
                      : 'Não informado'}
                  </p>
                </section>

                <div className="border-t" />

                {/* Valores */}
                <section className="space-y-2">
                  <h3 className="font-semibold">Valores</h3>

                  <div className="flex justify-between text-sm">
                    <span>Total do pedido</span>
                    <strong>{formatCurrency(order.totalPrice)}</strong>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span>Precisa de troco?</span>
                    <span>{order.needChange ? 'Sim' : 'Não'}</span>
                  </div>

                  {order.needChange && (
                    <div className="flex justify-between text-sm">
                      <span>Troco para</span>
                      <span>
                        {order.changeFor
                          ? formatCurrency(order.changeFor)
                          : 'Não informado'}
                      </span>
                    </div>
                  )}

                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>{formatCurrency(order.totalPrice)}</span>
                  </div>
                </section>

                <div className="border-t" />

                {/* Observações */}
                <section className="space-y-2">
                  <h3 className="font-semibold">Observações</h3>

                  <p className="text-muted-foreground text-sm">
                    {order.notes ?? 'Nenhuma observação informada.'}
                  </p>
                </section>

                <div className="border-t" />

                {/* Identificadores */}
                <section className="space-y-2">
                  <h3 className="font-semibold">Informações adicionais</h3>

                  <p className="text-muted-foreground text-xs break-all">
                    <strong>ID do pedido:</strong> {order.id}
                  </p>

                  <p className="text-muted-foreground text-xs break-all">
                    <strong>ID do cliente:</strong> {order.userId}
                  </p>

                  <p className="text-muted-foreground text-xs break-all">
                    <strong>ID do pagamento:</strong>{' '}
                    {order.payment?.provider ?? 'Não informado'}
                  </p>
                </section>
              </div>
            </CardWithAnimate>
          ))}
        </div>

        <h5 className="mt-8 text-xl font-bold">Histórico de compras</h5>
        <div className="mx-4 mt-4 flex flex-col gap-4">
          {completedOrders.map((order, index) => (
            <CardWithAnimate title={`Seu pedido 0${index + 1}`} key={order.id}>
              <div className="w-full space-y-5 rounded-xl border p-5">
                {/* Cabeçalho */}
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-muted-foreground text-sm">Pedido</p>
                    <h2 className="font-semibold">{order.id}</h2>
                  </div>

                  <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-700">
                    {statusLabels[order.status] ?? order.status}
                  </span>
                </div>

                <div className="space-y-2 text-sm">
                  <p>
                    <strong>Data:</strong>{' '}
                    {formatDate(order.createdAt.toString())}
                  </p>
                  <p>
                    <strong>Última atualização:</strong>{' '}
                    {formatDate(order.updatedAt.toString())}
                  </p>
                </div>

                <div className="border-t" />

                {/* Cliente */}
                <section className="space-y-2">
                  <h3 className="font-semibold">Dados do cliente</h3>

                  <p className="text-sm">
                    <strong>Nome:</strong>{' '}
                    {order.customerName ?? 'Não informado'}
                  </p>

                  <p className="text-sm">
                    <strong>Telefone:</strong>{' '}
                    {order.customerPhone ?? 'Não informado'}
                  </p>

                  <p className="text-sm">
                    <strong>WhatsApp:</strong>{' '}
                    {order.sendWhastsapp ? 'Solicitado' : 'Não solicitado'}
                  </p>
                </section>

                <div className="border-t" />

                {/* Entrega */}
                <section className="space-y-2">
                  <h3 className="font-semibold">Entrega</h3>

                  <p className="text-sm">
                    <strong>Modalidade:</strong>{' '}
                    {order.deliveryOption === 'PICKUP' ? 'Retirada' : 'Entrega'}
                  </p>

                  {order.deliveryOption !== 'PICKUP' && (
                    <>
                      <p className="text-sm">
                        <strong>Endereço:</strong>{' '}
                        {order.deliveryAddress ?? 'Não informado'}
                      </p>

                      <p className="text-sm">
                        <strong>Número:</strong>{' '}
                        {order.withoutAddressNumber
                          ? 'Sem número'
                          : (order.addressNumber ?? 'Não informado')}
                      </p>

                      <p className="text-sm">
                        <strong>Complemento:</strong>{' '}
                        {order.complement ?? 'Não informado'}
                      </p>

                      <p className="text-sm">
                        <strong>Referência:</strong>{' '}
                        {order.reference ?? 'Não informada'}
                      </p>

                      <p className="text-sm">
                        <strong>Localização:</strong>{' '}
                        {order.latitude && order.longitude
                          ? `${order.latitude}, ${order.longitude}`
                          : 'Não informada'}
                      </p>
                    </>
                  )}
                </section>

                <div className="border-t" />

                {/* Agendamento */}
                <section className="space-y-2">
                  <h3 className="font-semibold">Agendamento</h3>

                  <p className="text-sm">
                    <strong>Pedido agendado:</strong>{' '}
                    {order.scheduleOrder ? 'Sim' : 'Não'}
                  </p>

                  {order.scheduleOrder && (
                    <p className="text-sm">
                      <strong>Data agendada:</strong>{' '}
                      {order.scheduleDate
                        ? formatDate(order.scheduleDate.toString())
                        : 'Não informado'}
                    </p>
                  )}
                </section>

                <div className="border-t" />

                {/* Produtos */}
                <section className="space-y-3">
                  <h3 className="font-semibold">
                    Produtos ({order.orderItems.length})
                  </h3>

                  {order.orderItems.map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <img
                        src={`/uploads/${item.product.imageUrl}`}
                        alt={item.product.name ?? 'Produto'}
                        onError={getFallbackImage()}
                        className="h-16 w-16 rounded-md object-cover"
                        loading="lazy"
                      />

                      <div className="min-w-0 flex-1">
                        <p className="font-medium">
                          {item.product.name ?? 'Produto não identificado'}
                        </p>

                        <p className="text-muted-foreground text-xs">
                          {item.product.description ?? 'Sem descrição'}
                        </p>

                        <p className="text-muted-foreground text-sm">
                          {item.quantity} x {formatCurrency(item.unitPrice)}
                        </p>
                      </div>

                      <strong className="text-sm">
                        {formatCurrency(item.quantity * item.unitPrice)}
                      </strong>
                    </div>
                  ))}
                </section>

                <div className="border-t" />

                {/* Pagamento */}
                <section className="space-y-2">
                  <h3 className="font-semibold">Pagamento</h3>

                  <p className="text-sm">
                    <strong>Método:</strong>
                    {order.payment?.method
                      ? paymentLabels[order.payment.method]
                      : 'Não identificado'}
                  </p>

                  <p className="text-sm">
                    <strong>Valor:</strong>
                    {order.payment?.amount
                      ? formatCurrency(order.payment.amount)
                      : 'Não identificado'}
                  </p>

                  <p className="text-sm">
                    <strong>Pagamento registrado:</strong>{' '}
                    {order.payment?.createdAt
                      ? formatDate(order.payment.createdAt.toString())
                      : 'Não informado'}
                  </p>
                </section>

                <div className="border-t" />

                {/* Valores */}
                <section className="space-y-2">
                  <h3 className="font-semibold">Valores</h3>

                  <div className="flex justify-between text-sm">
                    <span>Total do pedido</span>
                    <strong>{formatCurrency(order.totalPrice)}</strong>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span>Precisa de troco?</span>
                    <span>{order.needChange ? 'Sim' : 'Não'}</span>
                  </div>

                  {order.needChange && (
                    <div className="flex justify-between text-sm">
                      <span>Troco para</span>
                      <span>
                        {order.changeFor
                          ? formatCurrency(order.changeFor)
                          : 'Não informado'}
                      </span>
                    </div>
                  )}

                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>{formatCurrency(order.totalPrice)}</span>
                  </div>
                </section>

                <div className="border-t" />

                {/* Observações */}
                <section className="space-y-2">
                  <h3 className="font-semibold">Observações</h3>

                  <p className="text-muted-foreground text-sm">
                    {order.notes ?? 'Nenhuma observação informada.'}
                  </p>
                </section>

                <div className="border-t" />

                {/* Identificadores */}
                <section className="space-y-2">
                  <h3 className="font-semibold">Informações adicionais</h3>

                  <p className="text-muted-foreground text-xs break-all">
                    <strong>ID do pedido:</strong> {order.id}
                  </p>

                  <p className="text-muted-foreground text-xs break-all">
                    <strong>ID do cliente:</strong> {order.userId}
                  </p>

                  <p className="text-muted-foreground text-xs break-all">
                    <strong>ID do pagamento:</strong>{' '}
                    {order.payment?.provider ?? 'Não informado'}
                  </p>
                </section>
              </div>
            </CardWithAnimate>
          ))}
        </div>
      </div>
    </div>
  );
};
