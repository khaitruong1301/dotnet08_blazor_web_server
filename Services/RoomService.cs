


using Microsoft.AspNetCore.SignalR.Client;
public class RoomService
{






  


    public event Action? OnChange;

    public void SetState() => OnChange?.Invoke();


}