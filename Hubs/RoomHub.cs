using Microsoft.AspNetCore.SignalR;

namespace dotnet08_blazor_web.Hubs;
public class RoomHub : Hub
{
    public static List<RoomDTO> Rooms { get; set; } = new List<RoomDTO>()
    {
        new RoomDTO { Id = 1, Name = "Room 1" }
    };

    // Phương thức kết nối và phương thức huỷ
    public override async Task OnConnectedAsync()
    {
        await base.OnConnectedAsync();

        // Xử lý khi kết nối
        Console.WriteLine($@"Kết nối thành công! ConnectionId: {Context.ConnectionId}");
        await Clients.All.SendAsync("phat_thong_bao", $@"Chào mừng {Context.ConnectionId} đã gia nhập hệ thống");

        //gửi room qua ws cho tất cả client
        await Clients.All.SendAsync("get_all_room", Rooms);
    }
    

    public async Task AddRoom(string roomName)
    {
        var room = new RoomDTO { Id = Rooms.Count + 1, Name = roomName };
        Rooms.Add(room);
        await Clients.All.SendAsync("get_all_room", Rooms);
    }

    public async Task SendMessage(string message)
    {
        Console.WriteLine($@"send message action");
        await Clients.All.SendAsync("phat_thong_bao", message);
    }



    public override async Task OnDisconnectedAsync(Exception? exception)
    {
        // Xử lý khi huỷ kết nối
        await base.OnDisconnectedAsync(exception);
    }


}